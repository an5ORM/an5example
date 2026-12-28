# This file is auto-generated. Do not edit directly.

CONTRACT_VERSION = "1.0.0"

MODEL_TO_TABLE = {
    "order": "orders",
    "user": "users",
}

MODEL_DESCRIPTIONS = {
    "order": "Represents a customer order in the system.",
    "user": "Represents a registered user in the database.",
}

MODEL_FIELDS = {
    "order": [
        { "name": "id", "type": "string", "sql": "TEXT", "isOptional": False, "hasDefault": True, "isId": True, "description": "Primary key for the Order table (auto-generated UUID)" },
        { "name": "userId", "type": "string", "sql": "VARCHAR(255)", "isOptional": False, "hasDefault": False, "isId": False, "description": "Foreign key linking to the User model who placed the order" },
        { "name": "total", "type": "number", "sql": "INTEGER", "isOptional": False, "hasDefault": True, "isId": False, "description": "Total cost amount of the order" },
        { "name": "status", "type": "string?", "sql": "VARCHAR(50)", "isOptional": True, "hasDefault": False, "isId": False, "description": "Order status: open, paid, shipped, cancelled" },
        { "name": "createdAt", "type": "Date", "sql": "DATETIME", "isOptional": False, "hasDefault": True, "isId": False, "description": "The date and time when the order was created" }
    ],
    "user": [
        { "name": "id", "type": "string", "sql": "TEXT", "isOptional": False, "hasDefault": True, "isId": True, "description": "Primary key for the User table (auto-generated UUID)" },
        { "name": "email", "type": "string", "sql": "VARCHAR(255)", "isOptional": False, "hasDefault": False, "isId": False, "description": "Unique email address used for login and notifications" },
        { "name": "name", "type": "string?", "sql": "VARCHAR(255)", "isOptional": True, "hasDefault": False, "isId": False, "description": "Display name of the user" },
        { "name": "isActive", "type": "boolean", "sql": "BOOLEAN", "isOptional": False, "hasDefault": True, "isId": False, "description": "Whether the user account is active" },
        { "name": "score", "type": "number", "sql": "INTEGER", "isOptional": False, "hasDefault": True, "isId": False, "description": "Accumulated score used in aggregation examples" },
        { "name": "embedding", "type": "number[] | string?", "sql": "VECTOR(3)", "isOptional": True, "hasDefault": False, "isId": False, "description": "Embedding vector for the semantic-search example" },
        { "name": "createdAt", "type": "Date", "sql": "DATETIME", "isOptional": False, "hasDefault": True, "isId": False, "description": "Timestamp when the user profile was created" }
    ],
}

RELATION_MAP = {
    "order": {
        "user": {
            "modelName": "user",
            "relationType": "one",
            "foreignKey": "userId",
            "localKey": "id"
        },
    },
    "user": {
        "orders": {
            "modelName": "order",
            "relationType": "many",
            "foreignKey": "userId",
            "localKey": "id"
        },
    },
}
