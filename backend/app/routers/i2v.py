from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from app.schemas.video import TaskCreateResponse
from app.core.dashscope_client import get_client, file_to_base64

router = APIRouter(prefix="/api/i2v", tags=["Image-to-Video"])


@router.post("", response_model=TaskCreateResponse)
async def create_i2v_task(
    first_frame: UploadFile = File(...),
    prompt: str = Form(""),
    resolution: str = Form("1080P"),
    duration: int = Form(5),
    watermark: bool = Form(True),
    seed: int | None = Form(None),
):
    b64 = await file_to_base64(first_frame)
    input_data = {
        "prompt": prompt,
        "media": [{"type": "first_frame", "url": b64}],
    }
    parameters = {
        "resolution": resolution,
        "duration": duration,
        "watermark": watermark,
    }
    if seed is not None:
        parameters["seed"] = seed

    try:
        result = await get_client().create_task(
            model="happyhorse-1.0-i2v",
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
