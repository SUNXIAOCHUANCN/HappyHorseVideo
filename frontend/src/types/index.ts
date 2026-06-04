export type Ratio = '16:9' | '9:16' | '1:1' | '4:3' | '3:4' | '4:5' | '5:4' | '9:21' | '21:9';
export type Resolution = '720P' | '1080P';
export type AudioSetting = 'auto' | 'origin';
export type TaskStatus = 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELED' | 'UNKNOWN';

export interface BaseParameters {
  resolution: Resolution;
  duration?: number;
  watermark: boolean;
  seed?: number | null;
}

export interface T2VRequest {
  prompt: string;
  ratio: Ratio;
  resolution: Resolution;
  duration: number;
  watermark: boolean;
  seed?: number | null;
}

export interface TaskCreateResponse {
  task_id: string;
  task_status: TaskStatus;
  request_id?: string;
}

export interface TaskQueryResponse {
  task_id: string;
  task_status: TaskStatus;
  video_url?: string;
  orig_prompt?: string;
  submit_time?: string;
  scheduled_time?: string;
  end_time?: string;
  code?: string;
  message?: string;
  request_id?: string;
}
