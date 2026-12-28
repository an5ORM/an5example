// This file is auto-generated. Do not edit deliberately.
import Foundation
import An5Adapters

/// A typed client for one model.
///
/// The runtime's `TableClient` works on untyped rows so it stays independent of the
/// schema; this adds the model's own type on top, which is what makes
/// `db.order.findMany()` come back as
/// `[Order]` rather than `[Row]`.
public struct ModelClient<T> {

    private let table: TableClient
    private let read: (Row) -> T
    private let write: (T) -> Values

    init(table: TableClient, read: @escaping (Row) -> T, write: @escaping (T) -> Values) {
        self.table = table
        self.read = read
        self.write = write
    }

    /// The model this client reads and writes.
    public var model: String { table.model }

    public func findMany() throws -> [T] { try table.findMany().map { read($0) } }

    public func findMany(_ query: Query) throws -> [T] { try table.findMany(query).map { read($0) } }

    public func findMany(filter: Where) throws -> [T] { try table.findMany(filter: filter).map { read($0) } }

    public func findMany(filter: Where, _ query: Query) throws -> [T] { try table.findMany(filter: filter, query).map { read($0) } }

    public func findFirst(_ query: Query = Query()) throws -> T? { try table.findFirst(query).map { read($0) } }

    public func findFirst(filter: Where) throws -> T? { try table.findFirst(filter: filter).map { read($0) } }

    public func findFirst(filter: Where, _ query: Query) throws -> T? { try table.findFirst(filter: filter, query).map { read($0) } }

    public func findUnique(_ query: Query) throws -> T? { try table.findUnique(query).map { read($0) } }

    public func findUnique(filter: Where) throws -> T? { try table.findUnique(filter: filter).map { read($0) } }

    public func findUnique(filter: Where, _ query: Query) throws -> T? { try table.findUnique(filter: filter, query).map { read($0) } }

    public func count(_ filter: Where? = nil) throws -> Int { try table.count(filter) }

    /// Inserts a value and returns it as stored.
    @discardableResult
    public func create(_ value: T) throws -> T { read(try table.create(write(value))) }

    /// Inserts a value and returns it with the relations the query asked for.
    @discardableResult
    public func create(_ value: T, _ query: Query) throws -> T { read(try table.create(write(value), query)) }

    /// Inserts many values, one statement each.
    @discardableResult
    public func createMany(_ values: [T], skipDuplicates: Bool = false) throws -> Int {
        try table.createMany(values.map(write), skipDuplicates: skipDuplicates)
    }

    /// Updates the matching rows and returns the first of them re-read.
    @discardableResult
    public func update(filter: Where, data: T) throws -> T? { try table.update(filter: filter, data: write(data)).map { read($0) } }

    /// Updates the matching rows and returns the first of them re-read with `query` options.
    @discardableResult
    public func update(filter: Where, data: T, query: Query) throws -> T? { try table.update(filter: filter, data: write(data), query: query).map { read($0) } }

    /// Updates every matching row and gives back how many changed.
    @discardableResult
    public func updateMany(filter: Where?, data: T) throws -> Int { try table.updateMany(filter: filter, data: write(data)) }

    /// Deletes the matching rows and returns the one that was there first.
    @discardableResult
    public func delete(filter: Where) throws -> T? { try table.delete(filter: filter).map { read($0) } }

    /// Deletes the matching rows and returns the first match with `query` options resolved first.
    @discardableResult
    public func delete(filter: Where, query: Query) throws -> T? { try table.delete(filter: filter, query: query).map { read($0) } }

    /// Deletes every matching row, or the whole table when `filter` is `nil`.
    @discardableResult
    public func deleteMany(filter: Where? = nil) throws -> Int { try table.deleteMany(filter: filter) }

    /// Updates the matching row when it exists, creates it otherwise.
    @discardableResult
    public func upsert(filter: Where, create: T, update: T) throws -> T {
        read(try table.upsert(filter: filter, create: write(create), update: write(update)))
    }

    /// Updates the matching row when it exists, creates it otherwise, applying `query` options.
    @discardableResult
    public func upsert(filter: Where, create: T, update: T, query: Query) throws -> T {
        read(try table.upsert(filter: filter, create: write(create), update: write(update), query: query))
    }

    /// One row of aggregate values, keyed `_count`, `_sum_<field>` and so on.
    public func aggregate(_ aggregate: Aggregate) throws -> Row { try table.aggregate(aggregate) }

    /// One row per group, each carrying the group's count and aggregates.
    public func groupBy(_ aggregate: Aggregate) throws -> [Row] { try table.groupBy(aggregate) }

    /// One row per group from a typed `GroupByBuilder`.
    public func groupBy(_ builder: An5Orm.GroupByBuilder) throws -> [Row] { try table.groupBy(builder.build()) }

    /// Indexes non-null relational vector rows (plus optional BM25 `textField`) into the attached external vector store in batches.
    @discardableResult
    public func indexVectors(
        vectorField: String = "embedding",
        filter: Where? = nil,
        take: Int? = nil,
        batchSize: Int = 200,
        collection: String? = nil,
        namespace: String? = nil,
        textField: String? = nil
    ) throws -> Int {
        try table.indexVectors(
            vectorField: vectorField,
            filter: filter,
            take: take,
            batchSize: batchSize,
            collection: collection,
            namespace: namespace,
            textField: textField
        )
    }

    /// The rows nearest a vector or matching BM25/hybrid text via NBase.
    public func vectorSearch(
        _ vector: [Double]? = nil,
        take: Int = 10,
        filter: Where? = nil,
        vectorField: String = "embedding",
        metric: DistanceMetric = .cosine,
        collection: String? = nil,
        namespace: String? = nil,
        text: String? = nil,
        alpha: Double? = nil,
        rrfK: Int? = nil,
        rerank: Bool? = nil,
        includeText: Bool? = nil
    ) throws -> [T] {
        try table.vectorSearch(
            vector,
            take: take,
            filter: filter,
            vectorField: vectorField,
            metric: metric,
            collection: collection,
            namespace: namespace,
            text: text,
            alpha: alpha,
            rrfK: rrfK,
            rerank: rerank,
            includeText: includeText
        ).map { read($0) }
    }
}

/// A read-only, typed client for one view.
///
/// The name avoids the runtime's own `ViewClient`, which is wrapped here: the runtime
/// returns `Row` values and this maps them to the generated model. There are no write
/// methods, so writing through a view does not compile.
public struct ViewModelClient<T> {

    private let client: ViewClient
    private let read: (Row) -> T

    init(view: ViewClient, read: @escaping (Row) -> T) {
        self.client = view
        self.read = read
    }

    /// The view this client reads.
    public var view: String { client.view }

    public func findMany() throws -> [T] { try client.findMany().map { read($0) } }

    public func findMany(_ query: Query) throws -> [T] { try client.findMany(query).map { read($0) } }

    public func findMany(filter: Where) throws -> [T] { try client.findMany(filter: filter).map { read($0) } }

    public func findMany(filter: Where, _ query: Query) throws -> [T] { try client.findMany(filter: filter, query).map { read($0) } }

    public func findFirst(_ query: Query = Query()) throws -> T? { try client.findFirst(query).map { read($0) } }

    public func findFirst(filter: Where) throws -> T? { try client.findFirst(filter: filter).map { read($0) } }

    public func findFirst(filter: Where, _ query: Query) throws -> T? { try client.findFirst(filter: filter, query).map { read($0) } }

    public func findUnique(_ query: Query) throws -> T? { try client.findUnique(query).map { read($0) } }

    public func findUnique(filter: Where) throws -> T? { try client.findUnique(filter: filter).map { read($0) } }

    public func findUnique(filter: Where, _ query: Query) throws -> T? { try client.findUnique(filter: filter, query).map { read($0) } }

    public func count(_ filter: Where? = nil) throws -> Int { try client.count(filter) }

    /// One row of aggregate values, keyed `_count`, `_sum_<field>` and so on.
    public func aggregate(_ aggregate: Aggregate) throws -> Row { try client.aggregate(aggregate) }

    /// One row per group, each carrying the group's count and aggregates.
    public func groupBy(_ aggregate: Aggregate) throws -> [Row] { try client.groupBy(aggregate) }

    /// One row per group from a typed `GroupByBuilder`.
    public func groupBy(_ builder: An5Orm.GroupByBuilder) throws -> [Row] { try client.groupBy(builder.build()) }

    /// The rows nearest a vector or matching BM25/hybrid text via NBase.
    public func vectorSearch(
        _ vector: [Double]? = nil,
        take: Int = 10,
        filter: Where? = nil,
        vectorField: String = "embedding",
        metric: DistanceMetric = .cosine,
        collection: String? = nil,
        namespace: String? = nil,
        text: String? = nil,
        alpha: Double? = nil,
        rrfK: Int? = nil,
        rerank: Bool? = nil,
        includeText: Bool? = nil
    ) throws -> [T] {
        try client.vectorSearch(
            vector,
            take: take,
            filter: filter,
            vectorField: vectorField,
            metric: metric,
            collection: collection,
            namespace: namespace,
            text: text,
            alpha: alpha,
            rrfK: rrfK,
            rerank: rerank,
            includeText: includeText
        ).map { read($0) }
    }
}

/// The AN5 entry point: one typed client per model, over one connection.
///
/// ```
/// let db = try An5Db(path: ":memory:")
/// let ada = try db.user.findUnique(filter: ["name": "Ada"])
/// ```
public final class An5Db {

    /// The runtime underneath, for raw SQL and for anything the typed clients miss.
    public let an5: An5Adapter

    /// Queries for `Order`.
    public let order: ModelClient<Order>

    /// Queries for `User`.
    public let user: ModelClient<User>

    /// Opens a database from a connection string, registering this schema with the runtime.
    public convenience init(connectionString: String) throws {
        if HttpVectorStoreClient.isVectorConnectionString(connectionString) {
            try self.init(vectorConnectionString: connectionString)
            return
        }
        let driver = try SQLiteDriver(path: An5Db.path(connectionString))
        self.init(adapter: An5Adapter(driver: driver,
                                          connectionString: connectionString,
                                          metadata: An5Metadata.metadata))
    }

    /// Opens a vector-only client from an external vector DB connection string.
    public convenience init(
        vectorConnectionString: String,
        transport: VectorHttpTransport? = nil
    ) throws {
        let adapter = try An5Adapter(
            vectorConnectionString: vectorConnectionString,
            metadata: An5Metadata.metadata,
            transport: transport
        )
        self.init(adapter: adapter)
    }

    /// Opens a vector-only client from a pre-configured `HttpVectorStoreClient`.
    public convenience init(vectorStore: HttpVectorStoreClient) {
        self.init(adapter: An5Adapter(vectorStore: vectorStore, metadata: An5Metadata.metadata))
    }

    /// Opens an in-memory or on-disk database, registering this schema with the runtime.
    public convenience init(path: String) throws {
        let driver = try SQLiteDriver(path: path)
        self.init(adapter: An5Adapter(driver: driver,
                                          connectionString: "sqlite::memory:",
                                          metadata: An5Metadata.metadata))
    }

    /// Wraps a runtime the caller already opened.
    public init(adapter: An5Adapter) {
        self.an5 = adapter
        self.order = ModelClient(
            table: adapter.table("Order"),
            read: { Order(row: $0) },
            write: { $0.values })
        self.user = ModelClient(
            table: adapter.table("User"),
            read: { User(row: $0) },
            write: { $0.values })
    }

    /// A typed client for a table outside this schema.
    public func table<T>(_ model: String, read: @escaping (Row) -> T, write: @escaping (T) -> Values) -> ModelClient<T> {
        ModelClient(table: an5.table(model), read: read, write: write)
    }

    /// A read-only client for a database view.
    public func view(_ name: String) -> ViewClient { an5.view(name) }

    /// The dialect the connection string points at.
    public var dialect: Dialect { an5.dialect }

    /// True when configured in vector-only mode without a relational SQL engine.
    public var isVectorStoreOnly: Bool { an5.vectorStoreOnly }

    /// Attaches or replaces the external vector store provider for sidecar search and indexing.
    public func setVectorStore(_ store: HttpVectorStoreClient?) {
        an5.setVectorStore(store)
    }

    /// Attaches or replaces the external vector store provider and returns this client.
    @discardableResult
    public func withVectorStore(_ store: HttpVectorStoreClient?) -> An5Db {
        an5.setVectorStore(store)
        return self
    }

    /// Checks health of the attached external vector store.
    public func vectorHealth() -> [String: Any] {
        an5.vectorHealth()
    }

    /// Lists collections or namespaces reported by the attached external vector store.
    public func listVectorCollections() throws -> [String] {
        try an5.listVectorCollections()
    }

    /// Runs a query and returns its rows keyed by column label.
    public func query(_ sql: String, _ parameters: [Any?] = []) throws -> [Row] {
        try an5.query(sql, parameters)
    }

    /// Runs a statement that returns no rows and gives back the affected row count.
    @discardableResult
    public func execute(_ sql: String, _ parameters: [Any?] = []) throws -> Int {
        try an5.execute(sql, parameters)
    }

    /// Runs `body` inside a transaction, committing on return and rolling back on failure.
    public func transaction<T>(_ body: (An5Adapter) throws -> T) throws -> T {
        try an5.transaction(body)
    }

    private static func path(_ connectionString: String) -> String {
        var target = connectionString.trimmingCharacters(in: .whitespacesAndNewlines)
        var lower = target.lowercased()
        if !lower.hasPrefix("sqlite:") && !lower.hasPrefix("file:")
            && (lower.hasPrefix("data source=") || lower.hasPrefix("datasource=")
                || (target.contains(";") && target.contains("="))) {
            for rawPart in target.split(separator: ";") {
                let part = rawPart.trimmingCharacters(in: .whitespacesAndNewlines)
                guard let eq = part.firstIndex(of: "=") else { continue }
                let key = part[..<eq]
                    .trimmingCharacters(in: .whitespacesAndNewlines)
                    .lowercased()
                    .replacingOccurrences(of: " ", with: "")
                if key == "datasource" {
                    target = part[part.index(after: eq)...]
                        .trimmingCharacters(in: .whitespacesAndNewlines)
                        .trimmingCharacters(in: CharacterSet(charactersIn: "\"'"))
                    lower = target.lowercased()
                    break
                }
            }
        }
        if lower.hasPrefix("sqlite://") {
            let rest = String(target.dropFirst("sqlite://".count))
            let bare = rest.split(separator: "?", maxSplits: 1).first.map(String.init) ?? rest
            if bare.lowercased() == "/:memory:" || bare.lowercased() == ":memory:" {
                return ":memory:"
            }
            return bare
        }
        if lower.hasPrefix("sqlite:") {
            let rest = String(target.dropFirst("sqlite:".count))
            let bare = rest.split(separator: "?", maxSplits: 1).first.map(String.init) ?? rest
            return bare.lowercased() == ":memory:" ? ":memory:" : bare
        }
        return target
    }
}
