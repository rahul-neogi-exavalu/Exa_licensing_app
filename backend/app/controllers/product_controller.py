from sqlalchemy.orm import Session

from app.schemas.product import ProductRead
from app.services.product_service import list_active_products


def handle_list_active_products(db: Session) -> list[ProductRead]:
    products = list_active_products(db)
    return [ProductRead.model_validate(product) for product in products]
