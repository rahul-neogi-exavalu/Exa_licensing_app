from pydantic import BaseModel, EmailStr, Field, field_validator

from app.schemas.user import UserRead


class RegisterRequest(BaseModel):
    tenant_name: str = Field(..., min_length=1)
    domain: str | None = None
    email: EmailStr
    full_name: str = Field(..., min_length=1)
    password: str = Field(..., min_length=1)

    @field_validator("tenant_name", "full_name")
    @classmethod
    def not_blank(cls, value: str) -> str:
        stripped = value.strip()
        if not stripped:
            raise ValueError("must not be empty")
        return stripped

    @field_validator("domain")
    @classmethod
    def blank_domain_to_none(cls, value: str | None) -> str | None:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1)


class RegisterResponse(BaseModel):
    message: str
    user: UserRead


class LoginResponse(BaseModel):
    message: str
    user: UserRead


class SessionResponse(BaseModel):
    user: UserRead
    tenant_name: str
