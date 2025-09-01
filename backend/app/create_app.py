from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import register_routers


def create_fastapi_app():
    app = FastAPI()

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",  # dev
            "http://localhost",  # prod
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    register_routers(app)

    return app
