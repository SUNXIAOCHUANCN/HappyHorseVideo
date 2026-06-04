from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from typing import List
from app.schemas.video import TaskCreateResponse
from app.core.dashscope_client import get_client, files_to_base64

router = APIRouter(prefix="/api/r2v", tags=["Reference-to-Video"])


@router.post("", response_model=TaskCreateResponse)
async def create_r2v_task(
    reference_images: List[UploadFile] = File(...),
    prompt: str = Form(...),
    ratio: str = Form("16:9"),
    resolution: str = Form("1080P"),
    duration: int = Form(5),
    watermark: bool = Form(True),
    seed: int | None = Form(None),
):
    if len(reference_images) < 1 or len(reference_images) > 9:
        raise HTTPException(status_code=400, detail="参考图像数量必须在 1~9 张之间")

    b64_list = await files_to_base64(reference_images)
    media = [{"type": "reference_image", "url": url} for url in b64_list]

    input_data = {"prompt": prompt, "media": media}
    parameters = {
        "resolution": resolution,
        "ratio": ratio,
        "duration": duration,
        "watermark": watermark,
    }
    if seed is not None:
        parameters["seed"] = seed

    try:
        result = await get_client().create_task(
            model="happyhorse-1.0-r2v",
            input_data=input_data,
            parameters=parameters,
        )
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    output = result.get("output", {})
    return TaskCreateResponse(
        task_id=output.get("task_id", ""),
        task_status=output.get("task_status", ""),
        request_id=result.get("request_id"),
    )
