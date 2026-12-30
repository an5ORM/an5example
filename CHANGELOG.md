# Changelog

## [Unreleased]

### Added
- **Regenerated TypeScript & Python example clients with `$use`/`$on`/`$off` and `use`/`on`/`off` middleware/event hooks (`generated/typescript/{base,index}.ts`, `generated/python/an5_client.py`)**: Regenerated example clients from `@an5/orm` to expose TypeScript `An5.An5Middleware`/`An5QueryEvent`/`An5ErrorEvent` types and `An5Client.$use/$on/$off/$emit` plus Python `An5Client.use/on/off/emit`.
- **Regenerated TypeScript & Python example clients with nested relation write typing (`generated/typescript/{Order,User}.ts`, `generated/python/an5_orm_types.py`)**: Regenerated example client types from `@an5/orm` to expose `connectOrCreate`, `deleteMany`, `updateMany`, boolean `disconnect`/`delete` types on TypeScript relation inputs, and optional relation write fields on Python `CreateInput`/`UpdateInput` dataclasses.
- **Regenerated TypeScript & Python example clients with `createManyAndReturn` / `updateManyAndReturn` args (`generated/typescript/`, `generated/python/{an5_orm_types.py,__init__.py}`)**: Regenerated example client types from `@an5/orm` to expose `createManyAndReturn`, `updateManyAndReturn`, `<Model>CreateManyAndReturnArgs`, and `<Model>UpdateManyAndReturnArgs`.
- **Regenerated TypeScript & Python example clients with `cursor` pagination args (`generated/typescript/`, `generated/python/an5_orm_types.py`)**: Regenerated example client types from `@an5/orm` to expose `cursor` (and `skip` on `FindFirstArgs`).
- **Regenerated TypeScript & Python example clients with `findFirstOrThrow` / `findUniqueOrThrow` and `An5NotFoundError` (`generated/typescript/base.ts`, `generated/python/{an5_client.py,__init__.py}`)**: Regenerated example clients from `@an5/orm` to expose non-nullable `findFirstOrThrow` / `findUniqueOrThrow` interfaces and Python `An5NotFoundError`.
- **Regenerated TypeScript & Python example clients with `<Model>Omit` and `omit` typing (`generated/typescript/`, `generated/python/{an5_orm_types.py,__init__.py}`)**: Regenerated TypeScript and Python example client types from `@an5/orm` to expose `<Model>Omit` and `omit` args across query and returning write signatures.
- **Regenerated TypeScript & Python example clients with `distinct` `FindManyArgs` / `FindFirstArgs` typing (`generated/typescript/`, `generated/python/an5_orm_types.py`)**: Regenerated TypeScript and Python example client types from `@an5/orm` to expose `distinct` on `FindManyArgs` and `FindFirstArgs`.
- **Regenerated Python example client with pool and vector options (`generated/python/an5_client.py`)**: Regenerated `generated/python/an5_client.py` from `@an5/orm` so `An5Client.__init__()` accepts and forwards `sqlite_vec`, `vector_strategy`, `pool_min`, `pool_max`, and `connection_timeout` to `create_an5_adapter()`.
- **Regenerated Python example client with context-manager lifecycle and `view()` parity (`generated/python/an5_client.py`)**: Regenerated `generated/python/an5_client.py` from `@an5/orm` to import `ViewClient` unconditionally and expose `view(name)`, `close()`, `__enter__()`, and `__exit__()`.
- **Regenerated TypeScript & Python example clients with versioned schema IR (`generated/typescript/an5-ir.json`) and `contractVersion` / `CONTRACT_VERSION` metadata**: Regenerated example outputs from `@an5/orm` to include `an5-ir.json` (`schemaVersion: "1.0.0"`) and runtime contract version checks on metadata registration.
- **Regenerated Go and .NET example clients with 6-provider external `VectorStore` parity (`generated/golang/client.go`, `generated/dotnet/An5DbContext.cs`)** — regenerated standalone Go and .NET example clients from `@an5/orm` with `HttpVectorStoreClient` (`CreateVectorStore` / `An5Provider.CreateVectorStore`) supporting `qdrant://`, `chroma://`, `pinecone://`, `weaviate://`, and `milvus://` alongside `NBaseVectorClient`.
- **Regenerated all 8 example clients with `listVectorCollections` discovery parity (`generated/`)** — regenerated `typescript/`, `python/`, `dotnet/`, `golang/`, `rust/`, `java/`, `kotlin/`, and `swift/` clients under `generated/` from `@an5/orm` to expose `$listVectorCollections()` / `list_vector_collections()` / `ListVectorCollectionsAsync()` / `ListVectorCollections()` / `listVectorCollections()`.
- **Regenerated Go and .NET example clients with external `VectorStore`, `IndexVectors`, & NBase BM25/hybrid `VectorSearch` parity (`generated/golang/client.go`, `generated/dotnet/An5DbContext.cs`)** — regenerated Go and `.NET` example clients from `@an5/orm` with standalone `NBaseVectorClient` (`nbase://`), `SetVectorStore`/`WithVectorStore`/`VectorHealth`, `TableClient.IndexVectors` (`TextField`), and BM25/hybrid `VectorSearch` (`Collection`, `Namespace`, `Text`, `Alpha`, `RrfK`, `Rerank`, `IncludeText`) support, completing all-8-language parity across `generated/`.
- **Regenerated TypeScript, Python, Rust, Java, Kotlin, and Swift example clients with external `VectorStore` & NBase BM25/hybrid parity (`generated/`, `examples/rust/src/main.rs`)** — regenerated all example clients from `@an5/orm` to expose external `VectorStore` helpers (`vectorHealth`/`$vectorHealth`/`vector_health`, `setVectorStore`/`withVectorStore`/`from_vector_store`/`connect_vector`), `indexVectors`/`index_vectors_with_text`, and NBase BM25/hybrid `vectorSearch` parameters (`text`, `alpha`, `rrfK`, `rerank`, `includeText`, `textField`), and updated `examples/rust/src/main.rs` to pass `..Default::default()` on `UserVectorSearchArgs`.

### Fixed
- **Regenerated Rust, Java, Kotlin, and Swift example clients (`generated/rust/src/client.rs`, `generated/java/ModelClient.java`, `generated/kotlin/An5Db.kt`, `generated/swift/Sources/An5Client/An5Db.swift`)** — regenerated Rust `client.rs` with `TableClient::delete(&DeleteArgs)` (`Result<Option<Model>>`, empty-`where_` rejection, `include`/`select` projections), `create_with_projections()`, `upsert_with_projections()`, and `create_many_skip_duplicates()`, plus Java/Kotlin/Swift `delete()`/`upsert()` projection overloads.
- **Regenerated Go, Rust, and Swift example clients connection dialect & SQLite DSN parity (`generated/golang/client.go`, `generated/rust/src/filters.rs`, `generated/swift/Sources/An5Client/An5Db.swift`)** — regenerated the Go, Rust, and Swift example clients with aligned ADO/URI dialect detection (`Data Source=:memory:` / `.sqlite` / `.db`, MySQL/PostgreSQL ADO keywords, `sqlserver://` scheme precedence) and SQLite DSN/path normalization.
- **Regenerated `.NET` example client DB-generated PK `Create()` & keyed `Upsert()` parity (`generated/dotnet/An5DbContext.cs`)** — regenerated `generated/dotnet/An5DbContext.cs` with `ModelPrimaryKeys`, `ModelPrimaryKeyIsString`, `IsUnsetNonStringId()`, `ExecuteInsert()`, `DEFAULT VALUES` / `() VALUES ()` inserts, DB-generated key retrieval, and `[Key]`-aware `Upsert()`.
- **Regenerated Go example client DB-generated PK `Create()` & keyed `Upsert()` parity (`generated/golang/`)** — regenerated the Go example client (`Order.go`, `User.go`, `client.go`, `metadata.go`) with `pk:"true"` tags, `ModelPrimaryKeyIsString`, `DEFAULT VALUES` / `() VALUES ()` inserts, DB-generated key retrieval, and keyed `Upsert()`.
- **Regenerated `.NET` example client `An5Provider.Detect()` SQL Server `Data Source=...` parity (`generated/dotnet/An5DbContext.cs`)** — regenerated the `.NET` client with `IsSqliteDataSource()` so SQL Server `Data Source=<host>;Initial Catalog=...` strings resolve to `An5Dialect.Mssql`.
- **Live CRUD harness `mysql2://` dialect detection (`test/crud.live.test.js`)** — recognized `mysql2://` alongside `mysql://` and `mariadb://` in `detectDialect()`.

### Added
- The example schema declares a real `VECTOR(3)` column and every example's DDL carries it.
  The .NET example uses SQL Server's own `VECTOR` type and ranks it with `VECTOR_DISTANCE`.
- **Java, Kotlin and Swift examples, each with its own gate** — `examples/java` is a Maven
  project that compiles the generated Java client with the JDBC adapter source and runs the
  CRUD example against SQLite; `examples/kotlin` compiles the Kotlin client and adapter with
  `kotlinc` and runs the same example; `examples/swift/An5Example` is a SwiftPM package that
  builds the generated Swift client over the runtime's own SQLite driver. They run as
  `test:java`, `test:kotlin` and `test:swift`, which `npm test` includes, and every gate
  skips with the reason when its toolchain is absent.
- Generated Java, Kotlin and Swift clients under `generated/`, from the generators an5Orm
  1.2.0 added.

### Changed
- Regenerate `generated/rust/src/filters.rs` with `Dialect::Mysql` detection and backtick identifier quoting from `@an5/orm`.
- Regenerate `generated/rust` with `vector_search`, so the example's Rust client matches the
  an5Orm generator. `npm run test:rust` builds the regenerated crate and runs the example
  against SQLite, which is what proves the new method compiles.
- Update `UserSelect`, `UserCreateInput`, `UserUpdateInput`, `UserOrderByInput`, `UserScalarFieldEnum` in `generated/typescript/User.ts`.
- Update `examples/dotnet/Program.cs`.
- Update `examples/golang/main.go`.
- Update `examples/rust/src/main.rs`.
- Update `generated/dotnet/An5DbContext.cs`.
- Update `generated/dotnet/An5OrmTypes.cs`.
- Update `generated/dotnet/User.cs`.
- Update `generated/golang/client.go`.
- Update `generated/golang/User.go`.
- Update `generated/python/an5_metadata.py`.
- Update `generated/python/an5_orm_types.py`.
- Update `generated/python/User.py`.
- Update `generated/rust/src/client.rs`.
- Update `generated/rust/src/metadata.rs`.
- Update `generated/rust/src/models.rs`.
- Update `generated/typescript/an5Metadata.ts`.
- Update `schema/user.an5`.
- Update `examples/java/src/main/java/an5/example/CrudExample.java`.
- Update `examples/kotlin/src/main/kotlin/an5/example/CrudExample.kt`.
- Update `examples/swift/An5Example/Sources/An5Example/main.swift`.
- Update `generated/java/An5Metadata.java`.
- Update `generated/java/An5OrmTypes.java`.
- Update `generated/java/An5Values.java`.
- Update `generated/java/User.java`.
- Update `generated/kotlin/An5Metadata.kt`.
- Update `generated/kotlin/An5OrmTypes.kt`.
- Update `generated/kotlin/User.kt`.
- Update `generated/swift/Sources/An5Client/An5Metadata.swift`.
- Update `generated/swift/Sources/An5Client/An5OrmTypes.swift`.
- Update `generated/swift/Sources/An5Client/User.swift`.
- Update `package.json`.
- Update `scripts/db-setup.cjs`.
- Update `scripts/ddl.cjs`.
- Update `test/crud-suite.js`.
- Update `test/crud.browser.test.js`.
- Update `test/crud.live.test.js`.
- Update `test/crud.sqlite.test.js`.

### Fixed
- `test:example:go` did not run: `npm --prefix … exec` leaves the working directory alone, so
  `go` looked for a module in the repository root and failed. It now uses `go -C`, and is part
  of `npm test`, which CI runs. The Go example was therefore never executed anywhere, which is
  how a vector column that could not be written stayed unnoticed: `test:go` only compiles and
  vets.
- The shared CRUD suite asserted a `VECTOR(n)` round-trip for every dialect, but only the
  SQLite DDL has that column, so the live harness against PostgreSQL, MySQL or SQL Server would
  have failed on a missing column. The strong assertion now runs where the column exists, and
  the shape assertion every dialect can satisfy stays.
- The Java, Kotlin, Swift and Go examples now write a vector, read it back and rank it, so a
  broken read path fails the example instead of only failing to compile.
- **The .NET example could not run from a checkout** — `UseAppHost=false`, so it runs as
  `dotnet <dll>` without needing a native apphost, and the `Microsoft.Data.Sqlite` and
  `Npgsql` packages the regenerated client needs are referenced explicitly. The compile
  check was passing without the dependency the generated source actually requires.
- The generated Go client recognises the bare `"sqlite"` connection string and strips the
  SQL Server `dbo.` prefix under SQLite, matching the ORM.
- Regenerated the Java and Python example clients from the an5Orm generator, so the Java example carries the corrected `An5DbContext` javadoc and the Python example's client docstrings show query keys the SQL builder resolves (`createdAt`, not `created_at`) and no longer advertise `UserWhereInput(...)`, which the adapter does not accept.
- Regenerated `generated/dotnet/An5DbContext.cs` and `generated/golang/client.go` from the updated `an5Orm` 1.3.2 generator so `.NET` `VectorSearch` decodes `float[]` vector properties across `cosine`, `euclidean` and `dot` metrics and Go `VectorSearch` skips the SQL Server `VECTOR_DISTANCE` query on SQLite.

## [0.1.1] - 2026-08-19

- chore: update build
