import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import PromptInput from '../components/PromptInput';
import FileUploader from '../components/FileUploader';
import ParameterPanel from '../components/ParameterPanel';
import TaskStatus from '../components/TaskStatus';
import VideoPlayer from '../components/VideoPlayer';
import { createI2V } from '../api/client';
import { useTaskPoll } from '../hooks/useTaskPoll';
import type { Resolution } from '../types';

export default function I2VPage() {
  const [prompt, setPrompt] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [resolution, setResolution] = useState<Resolution>('1080P');
  const [duration, setDuration] = useState(5);
  const [watermark, setWatermark] = useState(true);
  const [seed, setSeed] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { task, isPolling, startPolling, reset } = useTaskPoll();

  const handleSubmit = async () => {
    if (files.length === 0) return;
    setSubmitting(true);
    reset();
    try {
      const formData = new FormData();
      formData.append('first_frame', files[0]);
      formData.append('prompt', prompt);
      formData.append('resolution', resolution);
      formData.append('duration', String(duration));
      formData.append('watermark', String(watermark));
      if (seed) formData.append('seed', seed);

      const res = await createI2V(formData);
      startPolling(res.task_id);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-[26px] font-semibold text-[var(--text-primary)] tracking-tight">
          图生视频
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
          以上传的图片作为首帧，结合文本描述生成流畅视频
        </p>
      </div>

      <div className="claude-card p-6 space-y-5">
        <FileUploader
          files={files}
          onChange={setFiles}
          accept="image/jpeg,image/png,image/webp"
          label="首帧图片（必选）"
          type="image"
        />

        <PromptInput
          value={prompt}
          onChange={setPrompt}
          label="提示词（可选）"
          placeholder="描述视频中的运动或变化，例如：一只猫在草地上奔跑..."
        />

        <ParameterPanel
          resolution={resolution}
          onResolutionChange={setResolution}
          duration={duration}
          onDurationChange={setDuration}
          watermark={watermark}
          onWatermarkChange={setWatermark}
          seed={seed}
          onSeedChange={setSeed}
          showRatio={false}
        />

        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={files.length === 0 || submitting || isPolling}
            className="claude-btn claude-btn-primary w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4" />
            {submitting ? '提交中...' : isPolling ? '生成中...' : '生成视频'}
          </button>
        </div>
      </div>

      {task && (
        <div className="space-y-4">
          <TaskStatus status={task.task_status} taskId={task.task_id} />
          {task.video_url && <VideoPlayer url={task.video_url} />}
        </div>
      )}
    </div>
  );
}
