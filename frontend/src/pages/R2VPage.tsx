import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import PromptInput from '../components/PromptInput';
import FileUploader from '../components/FileUploader';
import ParameterPanel from '../components/ParameterPanel';
import TaskStatus from '../components/TaskStatus';
import VideoPlayer from '../components/VideoPlayer';
import { createR2V } from '../api/client';
import { useTaskPoll } from '../hooks/useTaskPoll';
import type { Ratio, Resolution } from '../types';

export default function R2VPage() {
  const [prompt, setPrompt] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [ratio, setRatio] = useState<Ratio>('16:9');
  const [resolution, setResolution] = useState<Resolution>('1080P');
  const [duration, setDuration] = useState(5);
  const [watermark, setWatermark] = useState(true);
  const [seed, setSeed] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { task, isPolling, startPolling, reset } = useTaskPoll();

  const handleSubmit = async () => {
    if (!prompt.trim() || files.length === 0) return;
    setSubmitting(true);
    reset();
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append('reference_images', f));
      formData.append('prompt', prompt.trim());
      formData.append('ratio', ratio);
      formData.append('resolution', resolution);
      formData.append('duration', String(duration));
      formData.append('watermark', String(watermark));
      if (seed) formData.append('seed', seed);

      const res = await createR2V(formData);
      startPolling(res.task_id);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-[26px] font-semibold text-[var(--text-primary)] tracking-tight">
          参考生视频
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
          上传多张参考图，通过文本描述将图像中的主体角色融合生成视频
        </p>
      </div>

      <div className="claude-card p-6 space-y-5">
        <FileUploader
          files={files}
          onChange={setFiles}
          accept="image/jpeg,image/png,image/webp"
          multiple
          maxFiles={9}
          label={`参考图像（1-9 张，已选 ${files.length} 张）`}
          type="image"
        />

        <PromptInput
          value={prompt}
          onChange={setPrompt}
          label="提示词（必须，使用 [Image 1]、[Image 2] 指代参考图）"
          placeholder="例如：[Image 1] 中身着红色旗袍的女性，镜头先以侧面中景勾勒旗袍修身剪裁..."
        />

        <ParameterPanel
          ratio={ratio}
          onRatioChange={setRatio}
          resolution={resolution}
          onResolutionChange={setResolution}
          duration={duration}
          onDurationChange={setDuration}
          watermark={watermark}
          onWatermarkChange={setWatermark}
          seed={seed}
          onSeedChange={setSeed}
        />

        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || files.length === 0 || submitting || isPolling}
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
