from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from typing import List
from app.schemas.video import TaskCreateResponse
from app.core.dashscope_client import get_client, file_to_base64, files_to_base64

router = APIRouter(prefix="/api/edit", tags=["Video Edit"])


@router.post("", response_model=TaskCreateResponse)
async def create_edit_task(
    prompt: str = Form(...),
    video: UploadFile = File(...),
    reference_images: List[UploadFile] = File(default=[]),
    resolution: str = Form("1080P"),
    watermark: bool = Form(True),
    audio_setting: str = Form("auto"),
    seed: int | None = Form(None),
):
    if len(reference_images) > 5:
        raise HTTPException(status_code=400, detail="参考图像数量不能超过 5 张")

    video_b64 = await file_to_base64(video)
    media: list[dict] = [{"type": "video", "url": video_b64}]

    if reference_images:
        b64_list = await files_to_base64(reference_images)
        media.extend([{"type": "reference_image", "url": url} for url in b64_list])

    input_data = {"prompt": prompt, "media": media}
    parameters = {
        "resolution": resolution,
        "watermark": watermark,
        "audio_setting": audio_setting,
    }
    if seed is not None:
        parameters["seed"] = seed

    try:
        result = await get_client().create_task(
            model="happyhorse-1.0-video-edit",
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
