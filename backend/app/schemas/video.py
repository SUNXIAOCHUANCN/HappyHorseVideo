from pydantic import BaseModel, Field
from typing import Literal


class BaseParameters(BaseModel):
    resolution: Literal["720P", "1080P"] = "1080P"
    duration: int = Field(default=5, ge=3, le=15)
    watermark: bool = True
    seed: int | None = Field(default=None, ge=0, le=2147483647)


class T2VRequest(BaseModel):
    prompt: str
    ratio: Literal["16:9", "9:16", "1:1", "4:3", "3:4", "4:5", "5:4", "9:21", "21:9"] = "16:9"
    resolution: Literal["720P", "1080P"] = "1080P"
    duration: int = Field(default=5, ge=3, le=15)
    watermark: bool = True
    seed: int | None = Field(default=None, ge=0, le=2147483647)


class I2VParameters(BaseModel):
    resolution: Literal["720P", "1080P"] = "1080P"
    duration: int = Field(default=5, ge=3, le=15)
    watermark: bool = True
    seed: int | None = Field(default=None, ge=0, le=2147483647)


class R2VRequest(BaseModel):
    prompt: str
    ratio: Literal["16:9", "9:16", "1:1", "4:3", "3:4", "4:5", "5:4", "9:21", "21:9"] = "16:9"
    resolution: Literal["720P", "1080P"] = "1080P"
    duration: int = Field(default=5, ge=3, le=15)
    watermark: bool = True
    seed: int | None = Field(default=None, ge=0, le=2147483647)


class EditParameters(BaseModel):
    resolution: Literal["720P", "1080P"] = "1080P"
    watermark: bool = True
    audio_setting: Literal["auto", "origin"] = "auto"
    seed: int | None = Field(default=None, ge=0, le=2147483647)


class TaskCreateResponse(BaseModel):
    task_id: str
    task_status: str
    request_id: str | None = None


class TaskQueryResponse(BaseModel):
    task_id: str
    task_status: str
    video_url: str | None = None
    orig_prompt: str | None = None
    submit_time: str | None = None
    scheduled_time: str | None = None
    end_time: str | None = None
    code: str | None = None
    message: str | None = None
    request_id: str | None = None
