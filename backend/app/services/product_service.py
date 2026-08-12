import uuid

from sqlalchemy.orm import Session

from app.models.product import Product


def list_active_products(db: Session) -> list[Product]:
    return db.query(Product).filter(Product.is_active == True).order_by(Product.product_name).all()  # noqa: E712


def get_active_product_by_id(db: Session, product_id: uuid.UUID) -> Product | None:
    return (
        db.query(Product)
        .filter(Product.product_id == product_id, Product.is_active == True)  # noqa: E712
        .one_or_none()
    )
