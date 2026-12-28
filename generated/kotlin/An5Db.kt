// This file is auto-generated. Do not edit directly.
package an5.client

import an5.adapters.AggregateBuilder
import an5.adapters.An5
import an5.adapters.Data
import an5.adapters.DistanceMetric
import an5.adapters.QueryBuilder
import an5.adapters.Row
import an5.adapters.TableClient
import an5.adapters.Where
import an5.adapters.vector.VectorStoreProvider
import an5.adapters.andOf
import an5.adapters.contains
import an5.adapters.eq
import an5.adapters.endsWith
import an5.adapters.gte
import an5.adapters.gt
import an5.adapters.lte
import an5.adapters.lt
import an5.adapters.notOf
import an5.adapters.orOf
import an5.adapters.startsWith

/**
 * A typed client for one model.
 *
 * The runtime's [TableClient] works on untyped rows so it stays independent of the schema;
 * this adds the model's own types on top, which is what makes `db.user.findMany {}` come
 * back as `List<User>`.
 */
class ModelClient<T : Any>(
    private val delegate: TableClient,
    private val read: (Row) -> T,
    private val write: (T) -> Data,
) {

    /** The model this client reads and writes. */
    val model: String get() = delegate.model

    fun findMany(): List<T> = delegate.findMany().map(read)

    fun findMany(block: QueryBuilder.() -> Unit): List<T> = delegate.findMany(block).map(read)

    fun findMany(filter: Where): List<T> = delegate.findMany(filter).map(read)

    fun findMany(filter: Where, block: QueryBuilder.() -> Unit): List<T> = delegate.findMany(filter, block).map(read)

    fun findFirst(block: QueryBuilder.() -> Unit = {}): T? = delegate.findFirst(block)?.let(read)

    fun findFirst(filter: Where): T? = delegate.findFirst(filter)?.let(read)

    fun findFirst(filter: Where, block: QueryBuilder.() -> Unit): T? = delegate.findFirst(filter, block)?.let(read)

    fun findUnique(block: QueryBuilder.() -> Unit): T? = delegate.findUnique(block)?.let(read)

    fun findUnique(filter: Where): T? = delegate.findUnique(filter)?.let(read)

    fun findUnique(filter: Where, block: QueryBuilder.() -> Unit): T? = delegate.findUnique(filter, block)?.let(read)

    fun count(filter: Where? = null): Long = delegate.count(filter)

    /** Inserts a value and returns it as stored. */
    fun create(value: T): T = delegate.create(write(value)).let(read)

    /** Inserts a value and returns it with the relations [block] asked for. */
    fun create(value: T, block: QueryBuilder.() -> Unit): T = delegate.create(write(value), block).let(read)

    /** Inserts many values, one statement each. */
    fun createMany(values: List<T>, skipDuplicates: Boolean = false): Int =
        delegate.createMany(values.map(write), skipDuplicates)

    /** Updates the matching rows and returns the first of them re-read. */
    fun update(filter: Where, value: T): T? = delegate.update(filter, write(value))?.let(read)

    /** Updates the matching rows and returns the first of them re-read with [block] options. */
    fun update(filter: Where, value: T, block: QueryBuilder.() -> Unit): T? = delegate.update(filter, write(value), block)?.let(read)

    /** Updates every matching row and gives back how many changed. */
    fun updateMany(filter: Where?, value: T): Int = delegate.updateMany(filter, write(value))

    /** Deletes the matching rows and returns the one that was there first. */
    fun delete(filter: Where): T? = delegate.delete(filter)?.let(read)

    /** Deletes the matching rows and returns the first match with [block] options resolved first. */
    fun delete(filter: Where, block: QueryBuilder.() -> Unit): T? =
        delegate.delete(filter, block)?.let(read)

    /** Deletes every matching row, or the whole table when [filter] is `null`. */
    fun deleteMany(filter: Where? = null): Int = delegate.deleteMany(filter)

    /** Updates the matching row when it exists, creates it otherwise. */
    fun upsert(filter: Where, create: T, update: T): T =
        delegate.upsert(filter, write(create), write(update)).let(read)

    /** Updates the matching row when it exists, creates it otherwise, applying [block] options. */
    fun upsert(filter: Where, create: T, update: T, block: QueryBuilder.() -> Unit): T =
        delegate.upsert(filter, write(create), write(update), block).let(read)

    /** One row of aggregate values, keyed `_count`, `_sum_<field>` and so on. */
    fun aggregate(block: AggregateBuilder.() -> Unit): Row = delegate.aggregate(block)

    /** One row per group, each carrying the group's count and aggregates. */
    fun groupBy(vararg by: String, block: AggregateBuilder.() -> Unit = {}): List<Row> =
        delegate.groupBy(*by, block = block)

    /** One row per group built through a typed [An5Orm.GroupByBuilder]. */
    fun groupBy(builder: An5Orm.GroupByBuilder): List<Row> = delegate.groupBy(builder.build())

    /** Indexes non-null relational vector rows (plus optional BM25 [textField]) into the attached external vector store in batches. */
    fun indexVectors(
        vectorField: String = "embedding",
        filter: Where? = null,
        take: Int? = null,
        batchSize: Int = 200,
        collection: String? = null,
        namespace: String? = null,
        textField: String? = null,
    ): Int = delegate.indexVectors(vectorField, filter, take, batchSize, collection, namespace, textField)

    /** The rows nearest [vector] or matching [text] (BM25 / hybrid via NBase). */
    fun vectorSearch(
        vector: DoubleArray? = null,
        take: Int = 10,
        filter: Where? = null,
        vectorField: String = "embedding",
        metric: DistanceMetric = DistanceMetric.COSINE,
        collection: String? = null,
        namespace: String? = null,
        text: String? = null,
        alpha: Double? = null,
        rrfK: Int? = null,
        rerank: Boolean? = null,
        includeText: Boolean? = null,
    ): List<T> = delegate.vectorSearch(vector, take, filter, vectorField, metric, collection, namespace, text, alpha, rrfK, rerank, includeText).map(read)
}

/**
 * A read-only, typed client for one view.
 *
 * It mirrors [ModelClient]'s read methods and stops there, so a write to a view does
 * not compile. The runtime's read-only client does the actual work.
 */
class ViewClient<T : Any>(
    private val delegate: an5.adapters.ViewClient,
    private val read: (Row) -> T,
) {

    /** The view this client reads. */
    val name: String get() = delegate.name

    fun findMany(): List<T> = delegate.findMany().map(read)

    fun findMany(block: QueryBuilder.() -> Unit): List<T> = delegate.findMany(block).map(read)

    fun findMany(filter: Where): List<T> = delegate.findMany(filter).map(read)

    fun findMany(filter: Where, block: QueryBuilder.() -> Unit): List<T> = delegate.findMany(filter, block).map(read)

    fun findFirst(block: QueryBuilder.() -> Unit = {}): T? = delegate.findFirst(block)?.let(read)

    fun findFirst(filter: Where): T? = delegate.findFirst(filter)?.let(read)

    fun findFirst(filter: Where, block: QueryBuilder.() -> Unit): T? = delegate.findFirst(filter, block)?.let(read)

    fun findUnique(block: QueryBuilder.() -> Unit): T? = delegate.findUnique(block)?.let(read)

    fun findUnique(filter: Where): T? = delegate.findUnique(filter)?.let(read)

    fun findUnique(filter: Where, block: QueryBuilder.() -> Unit): T? = delegate.findUnique(filter, block)?.let(read)

    fun count(filter: Where? = null): Long = delegate.count(filter)

    /** One row of aggregate values, keyed `_count`, `_sum_<field>` and so on. */
    fun aggregate(block: AggregateBuilder.() -> Unit): Row = delegate.aggregate(block)

    /** One row per group, each carrying the group's count and aggregates. */
    fun groupBy(vararg by: String, block: AggregateBuilder.() -> Unit = {}): List<Row> =
        delegate.groupBy(*by, block = block)

    /** One row per group built through a typed [An5Orm.GroupByBuilder]. */
    fun groupBy(builder: An5Orm.GroupByBuilder): List<Row> = delegate.groupBy(builder.build())

    /** The rows nearest [vector] or matching [text] (BM25 / hybrid via NBase). */
    fun vectorSearch(
        vector: DoubleArray? = null,
        take: Int = 10,
        filter: Where? = null,
        vectorField: String = "embedding",
        metric: DistanceMetric = DistanceMetric.COSINE,
        collection: String? = null,
        namespace: String? = null,
        text: String? = null,
        alpha: Double? = null,
        rrfK: Int? = null,
        rerank: Boolean? = null,
        includeText: Boolean? = null,
    ): List<T> = delegate.vectorSearch(vector, take, filter, vectorField, metric, collection, namespace, text, alpha, rrfK, rerank, includeText).map(read)
}

/**
 * The AN5 entry point: one typed client per model, over one connection.
 *
 * ```
 * An5Db(An5Config.connectionString()).use { db ->
 *     val ada = db.user.findUnique(mapOf("name" to "Ada"))
 * }
 * ```
 *
 * Not thread-safe, exactly like the runtime underneath: a transaction holds one open
 * connection that every statement in the block has to share.
 */
class An5Db internal constructor(private val an5: An5) : AutoCloseable {

    /** Opens a client, registering this schema with the runtime. */
    constructor(connectionString: String) : this(open(connectionString))

    /** Opens a vector-only client from a pre-configured [VectorStoreProvider]. */
    constructor(
        store: VectorStoreProvider,
        connectionString: String = store.getEndpoint(),
    ) : this(openVector(store, connectionString))

    /** Queries for `Order`. */
    val order: ModelClient<Order> =
        ModelClient(an5.table("Order"), Order::fromRow, Order::toValues)

    /** Queries for `User`. */
    val user: ModelClient<User> =
        ModelClient(an5.table("User"), User::fromRow, User::toValues)

    /** The dialect the connection string points at. */
    val dialect get() = an5.dialect

    /** A read-only client for a database view. */
    fun view(name: String) = an5.view(name)

    /** A typed client for a table outside this schema. */
    fun <T : Any> table(
        model: String,
        read: (Row) -> T,
        write: (T) -> Data,
    ): ModelClient<T> = ModelClient(an5.table(model), read, write)

    /** Runs a query and returns its rows keyed by column label. */
    fun query(sql: String, vararg parameters: Any?): List<Row> = an5.queryRaw(sql, *parameters)

    /** Runs a statement that returns no rows and gives back the affected row count. */
    fun execute(sql: String, vararg parameters: Any?): Int = an5.executeRaw(sql, *parameters)

    /** Runs [block] inside a transaction, committing on return and rolling back on failure. */
    fun <T> transaction(block: (An5) -> T): T = an5.transaction(block)

    /** The runtime underneath, for anything the typed clients do not cover. */
    fun adapter(): An5 = an5

    /** The attached external vector store provider, if any. */
    val vectorStore: VectorStoreProvider? get() = an5.vectorStore

    /** True when configured with a vector-only connection string and no SQL engine. */
    val isVectorStoreOnly: Boolean get() = an5.isVectorStoreOnly

    /** Attaches or replaces the external vector store for sidecar search and indexing. */
    fun setVectorStore(store: VectorStoreProvider?) = an5.setVectorStore(store)

    /** Attaches or replaces the external vector store and returns this client. */
    fun withVectorStore(store: VectorStoreProvider?): An5Db = apply { an5.setVectorStore(store) }

    /** Checks health of the attached external vector store. */
    fun vectorHealth(): Map<String, Any?> = an5.vectorHealth()

    /** Lists collections or namespaces reported by the attached external vector store. */
    fun listVectorCollections(): List<String> = an5.listVectorCollections()

    override fun close() = an5.close()

    companion object {
        private fun open(connectionString: String): An5 {
            An5Metadata.register()
            return An5(connectionString)
        }

        private fun openVector(store: VectorStoreProvider, connectionString: String): An5 {
            An5Metadata.register()
            return An5(store, connectionString)
        }
    }
}
