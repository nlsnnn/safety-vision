from fastapi import APIRouter, FastAPI

from app.api.predict.router import router as predict_router


def register_routers(app: FastAPI):
    root_router = APIRouter()

    @root_router.get("/ping")
    async def ping():
        return {"message": "Pong!"}

    app.include_router(root_router)
    app.include_router(predict_router)
