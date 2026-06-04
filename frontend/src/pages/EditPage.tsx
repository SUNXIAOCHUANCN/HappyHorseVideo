import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import PromptInput from '../components/PromptInput';
import FileUploader from '../components/FileUploader';
import ParameterPanel from '../components/ParameterPanel';
import TaskStatus from '../components/TaskStatus';
import VideoPlayer from '../components/VideoPlayer';
import { createEdit } from '../api/client';
import { useTaskPoll } from '../hooks/useTaskPoll';
import type { Resolution, AudioSetting } from '../types';

export default function EditPage() {
  const [prompt, setPrompt] = useState('');
  const [videoFile, setVideoFile] = useState<File[]>([]);
  const [refImages, setRefImages] = useState<File[]>([]);
  const [resolution, setResolution] = useState<Resolution>('1080P');
  const [watermark, setWatermark] = useState(true);
  const [audioSetting, setAudioSetting] = useState<AudioSetting>('auto');
  const [seed, setSeed] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { task, isPolling, startPolling, reset } = useTaskPoll();

  const handleSubmit = async () => {
    if (!prompt.trim() || videoFile.length === 0) return;
    setSubmitting(true);
    reset();
    try {
      const formData = new FormData();
      formData.append('video', videoFile[0]);
      refImages.forEach((f) => formData.append('reference_images', f));
      formData.append('prompt', prompt.trim());
      formData.append('resolution', resolution);
      formData.append('watermark', String(watermark));
      formData.append('audio_setting', audioSetting);
      if (seed) formData.append('seed', seed);

      const res = await createEdit(formData);
      startPolling(res.task_id);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-[26px] font-semibold text-[var(--text-primary)] tracking-tight">
          视频编辑
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
          输入视频与参考图，结合文本指令完成风格变换、局部替换等编辑任务
        </p>
      </div>

      <div className="claude-card p-6 space-y-5">
        <FileUploader
          files={videoFile}
          onChange={setVideoFile}
          accept="video/mp4,video/quicktime"
          label="待编辑视频（必选）"
          type="video"
        />

        <FileUploader
          files={refImages}
          onChange={setRefImages}
          accept="image/jpeg,image/png,image/webp"
          multiple
          maxFiles={5}
          label={`参考图像（可选，最多 5 张，已选 ${refImages.length} 张）`}
          type="image"
        />

        <PromptInput
          value={prompt}
          onChange={setPrompt}
          label="编辑指令（必须）"
          placeholder="描述编辑意图，例如：让视频中的角色穿上图片中的条纹毛衣..."
        />

        <ParameterPanel
          resolution={resolution}
          onResolutionChange={setResolution}
          watermark={watermark}
          onWatermarkChange={setWatermark}
          seed={seed}
          onSeedChange={setSeed}
          showRatio={false}
          showDuration={false}
          showAudio
          audioSetting={audioSetting}
          onAudioSettingChange={setAudioSetting}
        />

        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || videoFile.length === 0 || submitting || isPolling}
            className="claude-btn claude-btn-primary w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4" />
            {submitting ? '提交中...' : isPolling ? '处理中...' : '开始编辑'}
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
