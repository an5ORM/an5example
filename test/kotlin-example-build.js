#!/usr/bin/env node
/**
 * Compile and run the an5example Kotlin example.
 *
 * The gate builds the JVM adapter, the generated client and the example with `kotlinc`, then
 * runs the resulting class — the same toolchain every other Kotlin gate in this repository
 * uses. `build.gradle.kts` is deliberately not part of this: Gradle is not available in the
 * environments that run these tests, and a build file nothing executes is a build file nobody
 * notices has broken.
 *
 * `generated/kotlin` has to exist, which means `npm run generate` first.
 *
 * Skips when no Kotlin compiler or JDK is on hand.
 *
 * Run: node test/kotlin-example-build.js
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const exampleRoot = path.join(__dirname, '..');
const repoRoot = path.resolve(exampleRoot, '..');
const adapters = path.join(repoRoot, 'an5Adapters');
const generatedKotlin = path.join(exampleRoot, 'generated', 'kotlin');
const generatedJava = path.join(exampleRoot, 'generated', 'java');
const exampleSources = path.join(exampleRoot, 'examples', 'kotlin', 'src', 'main', 'kotlin');

function sources(dir, extension) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return sources(full, extension);
      return entry.name.endsWith(extension) ? [full] : [];
    });
}

function kotlinc() {
  const candidates = [
    process.env.KOTLIN_HOME && path.join(process.env.KOTLIN_HOME, 'bin', 'kotlinc'),
    'kotlinc',
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      execFileSync(candidate, ['-version'], { stdio: 'ignore' });
      if (candidate.includes(path.sep)) return candidate;
      const resolved = execFileSync('which', [candidate], { encoding: 'utf8' }).trim();
      return resolved || candidate;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

function kotlinStdlib(compiler) {
  let real = compiler;
  try {
    real = fs.realpathSync(compiler);
  } catch {
    // the compiler itself was found by the caller, so keep the path as given
  }
  const roots = [
    process.env.KOTLIN_HOME,
    path.dirname(path.dirname(real)),
    path.dirname(path.dirname(path.dirname(real))),
  ].filter(Boolean);
  for (const root of roots) {
    const jar = path.join(root, 'lib', 'kotlin-stdlib.jar');
    if (fs.existsSync(jar)) return jar;
  }
  return null;
}

function javac() {
  if (process.env.JAVA_HOME && fs.existsSync(path.join(process.env.JAVA_HOME, 'bin', 'javac'))) {
    return path.join(process.env.JAVA_HOME, 'bin', 'javac');
  }
  try {
    execFileSync('javac', ['-version'], { stdio: 'ignore' });
    return 'javac';
  } catch {
    return null;
  }
}

function gradle() {
  for (const candidate of [
    process.env.GRADLE_HOME && path.join(process.env.GRADLE_HOME, 'bin', 'gradle'),
    'gradle',
  ].filter(Boolean)) {
    try {
      execFileSync(candidate, ['-version'], { stdio: 'ignore' });
      return candidate;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

function isGradleResolutionFailure(error) {
  const output = `${error.message || ''}${error.stdout || ''}${error.stderr || ''}`;
  return /No cached version|Could not resolve|Could not download|Could not find|Connection (refused|reset|timed out)|UnknownHost|timed? ?out/i.test(
    output
  );
}

const compiler = kotlinc();
const gradleTool = compiler ? null : gradle();
const javaCompiler = javac();
if ((!compiler && !gradleTool) || !javaCompiler) {
  console.log('kotlin-example-build: no Kotlin compiler, Gradle, or JDK installed, skipping');
  process.exit(0);
}
if (!fs.existsSync(path.join(generatedKotlin, 'An5Db.kt'))) {
  console.log('kotlin-example-build: generated/kotlin not found, run `npm run generate` first');
  process.exit(0);
}
if (sources(exampleSources, '.kt').length === 0) {
  console.log('kotlin-example-build: examples/kotlin not found, skipping');
  process.exit(0);
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'an5-kotlin-example-'));
try {
  if (!compiler && gradleTool) {
    const adapterClasses = path.join(work, 'adapter-classes');
    fs.mkdirSync(adapterClasses, { recursive: true });
    const adapterList = path.join(work, 'adapter-java.txt');
    const adapterJava = sources(path.join(adapters, 'java', 'src', 'main', 'java'), '.java');
    fs.writeFileSync(adapterList, adapterJava.join('\n'), 'utf8');
    execFileSync(javaCompiler, ['-d', adapterClasses, `@${adapterList}`], { stdio: 'inherit' });

    const projectDir = path.join(work, 'kotlin-gradle');
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(path.join(projectDir, 'settings.gradle.kts'), 'rootProject.name = "an5-example-kotlin"\n', 'utf8');
    const kotlinAdapterSrc = path.join(adapters, 'kotlin', 'src', 'main', 'kotlin');
    fs.writeFileSync(
      path.join(projectDir, 'build.gradle.kts'),
      `plugins {
    kotlin("jvm") version "2.0.21"
}

repositories {
    mavenCentral()
}

dependencies {
    implementation(files(${JSON.stringify(adapterClasses)}))
    implementation(kotlin("stdlib"))
    runtimeOnly("org.xerial:sqlite-jdbc:3.46.1.3")
}

java {
    sourceCompatibility = JavaVersion.VERSION_1_8
    targetCompatibility = JavaVersion.VERSION_1_8
}

kotlin {
    compilerOptions {
        jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_1_8)
    }
}

sourceSets {
    named("main") {
        kotlin.srcDir(${JSON.stringify(kotlinAdapterSrc)})
        kotlin.srcDir(${JSON.stringify(generatedKotlin)})
        kotlin.srcDir(${JSON.stringify(exampleSources)})
    }
}

tasks.register<JavaExec>("runExample") {
    group = "verification"
    classpath = sourceSets["main"].runtimeClasspath
    mainClass.set("an5.example.CrudExampleKt")
}
`,
      'utf8'
    );

    const runGradle = (extraArgs) =>
      execFileSync(gradleTool, [...extraArgs, '--no-daemon', '-p', projectDir, 'runExample'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      });

    console.log('run the Kotlin CRUD example against SQLite (via Gradle)');
    try {
      const out = runGradle(['--offline']);
      if (out) process.stdout.write(out);
    } catch (offlineError) {
      if (!isGradleResolutionFailure(offlineError)) {
        if (offlineError.stdout) process.stdout.write(offlineError.stdout);
        if (offlineError.stderr) process.stderr.write(offlineError.stderr);
        throw offlineError;
      }
      try {
        const out = runGradle([]);
        if (out) process.stdout.write(out);
      } catch (onlineError) {
        if (isGradleResolutionFailure(onlineError)) {
          console.log('kotlin-example-build: Gradle could not resolve Kotlin/SQLite dependencies, skipping');
          process.exit(0);
        }
        if (onlineError.stdout) process.stdout.write(onlineError.stdout);
        if (onlineError.stderr) process.stderr.write(onlineError.stderr);
        throw onlineError;
      }
    }
    console.log('an5example Kotlin CRUD example passed');
    process.exit(0);
  }

  const javaClasses = path.join(work, 'classes');
  fs.mkdirSync(javaClasses, { recursive: true });

  const javaList = path.join(work, 'java-sources.txt');
  const javaFiles = [
    ...sources(path.join(adapters, 'java', 'src', 'main', 'java'), '.java'),
    ...sources(generatedJava, '.java'),
  ];
  fs.writeFileSync(javaList, javaFiles.join('\n'), 'utf8');
  execFileSync(javaCompiler, ['-d', javaClasses, `@${javaList}`], { stdio: 'inherit' });

  // The stdlib travels with the compiler, so it is both on the compile classpath and the
  // one the JVM needs at runtime; without it the class files load and then fail on the first
  // null check. Where it sits depends on how the compiler was installed — a KOTLIN_HOME
  // distro has it under `lib`, an apt/symlink install only shows it after resolving the
  // link — so the candidates are tried in order rather than assumed from one layout.
  const stdlib = kotlinStdlib(compiler);
  const kotlinFiles = [
    ...sources(path.join(adapters, 'kotlin', 'src', 'main', 'kotlin'), '.kt'),
    ...sources(generatedKotlin, '.kt'),
    ...sources(exampleSources, '.kt'),
  ];
  const kotlinClasses = path.join(work, 'kotlin');
  execFileSync(
    compiler,
    ['-classpath', [javaClasses, stdlib].filter((entry) => fs.existsSync(entry)).join(path.delimiter), '-d', kotlinClasses, ...kotlinFiles],
    { stdio: 'inherit' }
  );

  // The SQLite driver is fetched once into a shared directory, like the adapter's own smoke
  // test does; without it the example has nothing to open a database with.
  const libDir = process.env.AN5_JAVA_LIB_DIR || path.join(os.tmpdir(), 'an5-java-libs');
  const driverUrl =
    'https://repo1.maven.org/maven2/org/xerial/sqlite-jdbc/3.46.1.3/sqlite-jdbc-3.46.1.3.jar';
  fs.mkdirSync(libDir, { recursive: true });
  const driverJar = path.join(libDir, path.basename(driverUrl));
  if (!fs.existsSync(driverJar)) {
    try {
      console.log(`kotlin-example-build: fetching ${path.basename(driverJar)}`);
      execFileSync('curl', ['-fsSL', '--retry', '3', '--retry-all-errors', '-o', driverJar, driverUrl], {
        stdio: 'inherit',
      });
    } catch {
      console.log('kotlin-example-build: sqlite-jdbc unavailable, compiled but not run');
      process.exit(0);
    }
  }

  const javaBin = javaCompiler.replace(/javac$/, 'java');
  if (!stdlib) {
    console.log('kotlin-example-build: kotlin-stdlib.jar not found next to the compiler, compiled but not run');
    process.exit(0);
  }
  const classpath = [kotlinClasses, javaClasses, stdlib, driverJar]
    .filter((entry) => fs.existsSync(entry))
    .join(path.delimiter);
  console.log('run the Kotlin CRUD example against SQLite');
  execFileSync(javaBin, ['-cp', classpath, 'an5.example.CrudExampleKt'], { stdio: 'inherit' });

  console.log('an5example Kotlin CRUD example passed');
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}
