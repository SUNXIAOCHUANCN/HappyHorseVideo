import os
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# 优先加载项目根目录的 .env
env_path = os.path.join(os.path.dirname(__file__), "../../../.env")
load_dotenv(env_path)


class Settings(BaseSettings):
    dashscope_api_key: str
    dashscope_base_url: str = "https://dashscope.aliyuncs.com"
    app_name: str = "HappyHorse Video API"
    cors_origins: list[str] = ["*"]


settings = Settings()
