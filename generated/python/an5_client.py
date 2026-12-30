# This file is auto-generated. Do not edit directly.
import os
from typing import Dict, List, Optional, Any, Callable, TYPE_CHECKING

from an5_adapter import An5Adapter, AdapterTableClient, ViewClient, create_an5_adapter, set_adapter_metadata, An5DatabaseError, An5NotFoundError

try:
    from .an5_metadata import CONTRACT_VERSION, MODEL_TO_TABLE, MODEL_FIELDS, RELATION_MAP
except ImportError:
    from an5_metadata import CONTRACT_VERSION, MODEL_TO_TABLE, MODEL_FIELDS, RELATION_MAP

if TYPE_CHECKING:
    try:
        from .Order import OrderRow
    except ImportError:
        from .an5_models import OrderRow  # fallback aggregator
    try:
        from .User import UserRow
    except ImportError:
        from .an5_models import UserRow  # fallback aggregator

class An5Client:
    """AN5 Python ORM Client - type-safe database access.

    Accepts both schema field names (`createdAt`) and snake_case aliases (`created_at`),
    as well as typed filter/input dataclasses from `an5_orm_types`.

    Usage:
        db = An5Client()
        users = db.user.find_many(where={"name": {"contains": "John"}}, order_by={"created_at": "asc"}, take=10)
        user  = db.user.find_first(where={"id": "abc"})
        new   = db.user.create(data={"name": "Alice", "email": "alice@example.com"})
    """
    def __init__(
        self,
        connection_string: Optional[str] = None,
        sqlite_vec: Optional[str] = None,
        vector_strategy: Optional[str] = None,
        pool_min: int = 1,
        pool_max: int = 10,
        connection_timeout: Optional[int] = None,
    ):
        conn_str = (connection_string or 
                    os.getenv("DATABASE_URL") or 
                    "Server=localhost;Database=master;Trusted_Connection=True;TrustServerCertificate=True;")
        set_adapter_metadata({"contract_version": CONTRACT_VERSION, "model_to_table": MODEL_TO_TABLE, "model_fields": MODEL_FIELDS, "relation_map": RELATION_MAP})
        adapter_kwargs: Dict[str, Any] = {}
        if sqlite_vec is not None:
            adapter_kwargs["sqlite_vec"] = sqlite_vec
        if vector_strategy is not None:
            adapter_kwargs["vector_strategy"] = vector_strategy
        if pool_min != 1:
            adapter_kwargs["pool_min"] = pool_min
        if pool_max != 10:
            adapter_kwargs["pool_max"] = pool_max
        if connection_timeout is not None:
            adapter_kwargs["connection_timeout"] = connection_timeout
        self.adapter: An5Adapter = create_an5_adapter(conn_str, **adapter_kwargs)

        client = AdapterTableClient(self.adapter, "Order")
        self.Order: AdapterTableClient["OrderRow"] = client
        self.Orders: AdapterTableClient["OrderRow"] = client
        self.order: AdapterTableClient["OrderRow"] = client
        self.orders: AdapterTableClient["OrderRow"] = client
        client = AdapterTableClient(self.adapter, "User")
        self.User: AdapterTableClient["UserRow"] = client
        self.Users: AdapterTableClient["UserRow"] = client
        self.user: AdapterTableClient["UserRow"] = client
        self.users: AdapterTableClient["UserRow"] = client

    def __getattr__(self, name: str) -> AdapterTableClient[Any]:
        return self.adapter.table(name)

    def view(self, name: str) -> ViewClient:
        return self.adapter.view(name)

    def close(self) -> None:
        self.adapter.close()

    def __enter__(self) -> 'An5Client':
        return self

    def __exit__(self, exc_type: Any, exc_val: Any, exc_tb: Any) -> None:
        self.close()

    def use(self, middleware: Callable[[Dict[str, Any]], Any]) -> 'An5Client':
        self.adapter.use(middleware)
        return self

    def on(self, event: str, callback: Callable[..., Any]) -> 'An5Client':
        self.adapter.on(event, callback)
        return self

    def off(self, event: str, callback: Callable[..., Any]) -> 'An5Client':
        self.adapter.off(event, callback)
        return self

    def emit(self, event: str, *args: Any) -> None:
        self.adapter.emit(event, *args)

    def query_raw(self, sql: str, *params) -> List[Dict]:
        return self.adapter.query_raw(sql, *params)

    def execute_raw(self, sql: str, *params) -> int:
        return self.adapter.execute_raw(sql, *params)

    def transaction(
        self,
        fn: Callable,
        isolation_level: Optional[str] = None,
        timeout: Optional[float] = None,
    ) -> Any:
        return self.adapter.transaction(fn, isolation_level=isolation_level, timeout=timeout)

    @property
    def vector_store_only(self) -> bool:
        return self.adapter.vector_store_only

    def vector_store(self) -> Any:
        return self.adapter.vector_store()

    def set_vector_store(self, store: Any) -> None:
        self.adapter.set_vector_store(store)

    def vector_health(self) -> Dict[str, Any]:
        return self.adapter.vector_health()

    def list_vector_collections(self) -> List[str]:
        return self.adapter.list_vector_collections()
