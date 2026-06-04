from fastapi import APIRouter, HTTPException
from app.schemas.video import TaskQueryResponse
from app.core.dashscope_client import get_client

router = APIRouter(prefix="/api/tasks", tags=["Tasks"])


@router.get("/{task_id}", response_model=TaskQueryResponse)
async def query_task(task_id: str):
    try:
        result = await get_client().get_task(task_id)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))

    output = result.get("output", {})
    return TaskQueryResponse(
        task_id=output.get("task_id", task_id),
        task_status=output.get("task_status", "UNKNOWN"),
        video_url=output.get("video_url"),
        orig_prompt=output.get("orig_prompt"),
        submit_time=output.get("submit_time"),
        scheduled_time=output.get("scheduled_time"),
        end_time=output.get("end_time"),
        code=output.get("code"),
        message=output.get("message"),
        request_id=result.get("request_id"),
    )
