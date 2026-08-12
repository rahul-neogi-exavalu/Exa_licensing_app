import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class BuyPlanRequest(BaseModel):
    plan_id: uuid.UUID
    product_id: uuid.UUID
    full_name: str = Field(..., min_length=1)
    email: EmailStr
    organization_name: str = Field(..., min_length=1)
    phone: str | None = None
    notes: str | None = None

    @field_validator("full_name", "organization_name")
    @classmethod
    def not_blank(cls, value: str) -> str:
        stripped = value.strip()
        if not stripped:
            raise ValueError("must not be empty")
        return stripped

    @field_validator("phone", "notes")
    @classmethod
    def blank_to_none(cls, value: str | None) -> str | None:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class LicenseRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    license_id: uuid.UUID
    product_id: uuid.UUID
    plan_id: uuid.UUID
    tenant_id: uuid.UUID
    user_id: uuid.UUID
    license_key: str
    is_active: bool
    expires_at: datetime | None


class BuyPlanResponse(BaseModel):
    message: str
    license: LicenseRead


class UpgradeLicenseRequest(BaseModel):
    existing_license_key: str = Field(..., min_length=1)
    new_plan_id: uuid.UUID


class UpgradeLicenseResponse(BaseModel):
    message: str
    license: LicenseRead
