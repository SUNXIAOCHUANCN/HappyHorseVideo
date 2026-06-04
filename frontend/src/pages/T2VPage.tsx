import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import PromptInput from '../components/PromptInput';
import ParameterPanel from '../components/ParameterPanel';
import TaskStatus from '../components/TaskStatus';
import VideoPlayer from '../components/VideoPlayer';
import { createT2V } from '../api/client';
import { useTaskPoll } from '../hooks/useTaskPoll';
import type { Ratio, Resolution } from '../types';

export default function T2VPage() {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState<Ratio>('16:9');
  const [resolution, setResolution] = useState<Resolution>('1080P');
  const [duration, setDuration] = useState(5);
  const [watermark, setWatermark] = useState(true);
  const [seed, setSeed] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { task, isPolling, startPolling, reset } = useTaskPoll();

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setSubmitting(true);
    reset();
    try {
      const res = await createT2V({
        prompt: prompt.trim(),
        ratio,
        resolution,
        duration,
        watermark,
        seed: seed ? Number(seed) : undefined,
      });
      startPolling(res.task_id);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-[26px] font-semibold text-[var(--text-primary)] tracking-tight">
          文生视频
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
          输入文本描述，由 AI 生成物理真实、运动流畅的视频
        </p>
      </div>

      <div className="claude-card p-6 space-y-5">
        <PromptInput
          value={prompt}
          onChange={setPrompt}
          placeholder="描述你想要生成的视频场景，例如：一座由硬纸板和瓶盖搭建的微型城市，在夜晚焕发出生机..."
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
            disabled={!prompt.trim() || submitting || isPolling}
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
