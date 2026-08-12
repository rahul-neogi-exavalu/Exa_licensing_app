from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str
    frontend_url: str = "http://localhost:3000"
    environment: str = "development"
    session_ttl_hours: int = 24
    license_validity_days: int = 365


@lru_cache
def get_settings() -> Settings:
    return Settings()
