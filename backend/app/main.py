from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.settings import get_settings
from app.exception_handlers import register_exception_handlers
from app.routes.auth_routes import router as auth_router
from app.routes.health_routes import router as health_router
from app.routes.license_routes import router as license_router
from app.routes.plan_routes import router as plan_router
from app.routes.product_routes import router as product_router

settings = get_settings()

app = FastAPI(title="Datalytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

app.include_router(health_router)
app.include_router(auth_router)
app.include_router(plan_router)
app.include_router(product_router)
app.include_router(license_router)
