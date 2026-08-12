from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.controllers.product_controller import handle_list_active_products
from app.database.connection import get_db
from app.schemas.product import ProductRead

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=list[ProductRead])
def list_products(db: Session = Depends(get_db)) -> list[ProductRead]:
    return handle_list_active_products(db)
