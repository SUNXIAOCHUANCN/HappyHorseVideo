from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.dashscope_client import init_client
from app.routers import t2v, i2v, r2v, edit, tasks


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_client(settings.dashscope_api_key, settings.dashscope_base_url)
    yield


app = FastAPI(title=settings.app_name, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(t2v.router)
app.include_router(i2v.router)
app.include_router(r2v.router)
app.include_router(edit.router)
app.include_router(tasks.router)


@app.get("/health")
async def health_check():
    return {"status": "ok"}
