from sqlalchemy.orm import Session

from app.models.tenant import Tenant


def get_tenant_by_normalized_name(db: Session, normalized_tenant_name: str) -> Tenant | None:
    return (
        db.query(Tenant)
        .filter(Tenant.tenant_name == normalized_tenant_name)
        .one_or_none()
    )


def build_tenant(normalized_tenant_name: str, domain: str | None) -> Tenant:
    return Tenant(tenant_name=normalized_tenant_name, domain=domain, is_active=True)


def get_or_create_tenant(db: Session, normalized_tenant_name: str, domain: str | None) -> Tenant:
    """Find the tenant by normalized name, creating it if absent.

    Flushes (not commits) so the caller's transaction stays atomic with the
    subsequent user insert.
    """
    tenant = get_tenant_by_normalized_name(db, normalized_tenant_name)
    if tenant is not None:
        return tenant

    tenant = build_tenant(normalized_tenant_name, domain)
    db.add(tenant)
    db.flush()
    return tenant
