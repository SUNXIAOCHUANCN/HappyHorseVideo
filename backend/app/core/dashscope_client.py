import base64
import httpx
from fastapi import UploadFile


class DashScopeClient:
    def __init__(self, api_key: str, base_url: str):
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self._client = httpx.AsyncClient(timeout=60.0)

    async def create_task(self, model: str, input_data: dict, parameters: dict | None = None) -> dict:
        url = f"{self.base_url}/api/v1/services/aigc/video-generation/video-synthesis"
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "X-DashScope-Async": "enable",
        }
        payload: dict = {
            "model": model,
            "input": input_data,
        }
        if parameters:
            payload["parameters"] = parameters

        resp = await self._client.post(url, headers=headers, json=payload)
        resp.raise_for_status()
        return resp.json()

    async def get_task(self, task_id: str) -> dict:
        url = f"{self.base_url}/api/v1/tasks/{task_id}"
        headers = {"Authorization": f"Bearer {self.api_key}"}
        resp = await self._client.get(url, headers=headers)
        resp.raise_for_status()
        return resp.json()

    async def close(self):
        await self._client.aclose()


# 全局 client 实例，由 main.py lifespan 初始化
client: DashScopeClient | None = None


def init_client(api_key: str, base_url: str) -> DashScopeClient:
    global client
    client = DashScopeClient(api_key, base_url)
    return client


def get_client() -> DashScopeClient:
    if client is None:
        raise RuntimeError("DashScope client not initialized")
    return client


async def file_to_base64(file: UploadFile) -> str:
    content = await file.read()
    mime = file.content_type or "application/octet-stream"
    b64 = base64.b64encode(content).decode("utf-8")
    return f"data:{mime};base64,{b64}"


async def files_to_base64(files: list[UploadFile]) -> list[str]:
    return [await file_to_base64(f) for f in files]
