import uuid

from pydantic import BaseModel, ConfigDict


class PlanRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    plan_id: uuid.UUID
    plan_name: str
    scope: str
    default_max_data_sources: int
    default_max_dq_rules: int
    default_max_monitored_tables: int
