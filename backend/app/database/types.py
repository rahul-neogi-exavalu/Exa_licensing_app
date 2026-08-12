from sqlalchemy import SmallInteger
from sqlalchemy.types import TypeDecorator


class SmallIntBoolean(TypeDecorator):
    """Maps a Python bool to the smallint (0/1) columns used for is_active in this schema."""

    impl = SmallInteger
    cache_ok = True

    def process_bind_param(self, value: bool | None, dialect) -> int | None:
        if value is None:
            return None
        return 1 if value else 0

    def process_result_value(self, value: int | None, dialect) -> bool | None:
        if value is None:
            return None
        return bool(value)
