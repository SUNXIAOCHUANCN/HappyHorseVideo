from fastapi import APIRouter, HTTPException
from app.schemas.video import T2VRequest, TaskCreateResponse
from app.core.dashscope_client import get_client

router = APIRouter(prefix="/api/t2v", tags=["Text-to-Video"])


@router.post("", response_model=TaskCreateResponse)
async def create_t2v_task(req: T2VRequest):
    parameters = {
        "resolution": req.resolution,
        "ratio": req.ratio,
        "duration": req.duration,
        "watermark": req.watermark,
    }
    if req.seed is not None:
        parameters["seed"] = req.seed

    input_data = {"prompt": req.prompt}

    try:
        result = await get_client().create_task(
            model="happyhorse-1.0-t2v",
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
