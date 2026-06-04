import type { Ratio, Resolution, AudioSetting } from '../types';

interface ParameterPanelProps {
  ratio?: Ratio;
  onRatioChange?: (v: Ratio) => void;
  resolution: Resolution;
  onResolutionChange: (v: Resolution) => void;
  duration?: number;
  onDurationChange?: (v: number) => void;
  watermark: boolean;
  onWatermarkChange: (v: boolean) => void;
  seed: string;
  onSeedChange: (v: string) => void;
  audioSetting?: AudioSetting;
  onAudioSettingChange?: (v: AudioSetting) => void;
  showRatio?: boolean;
  showDuration?: boolean;
  showAudio?: boolean;
}

const ratios: Ratio[] = ['16:9', '9:16', '1:1', '4:3', '3:4', '4:5', '5:4', '9:21', '21:9'];
const resolutions: Resolution[] = ['720P', '1080P'];
const durations = [3, 5, 8, 10, 15];

export default function ParameterPanel({
  ratio,
  onRatioChange,
  resolution,
  onResolutionChange,
  duration,
  onDurationChange,
  watermark,
  onWatermarkChange,
  seed,
  onSeedChange,
  audioSetting,
  onAudioSettingChange,
  showRatio = true,
  showDuration = true,
  showAudio = false,
}: ParameterPanelProps) {
  return (
    <div className="animate-fade-in space-y-5">
      {/* Ratio */}
      {showRatio && ratio !== undefined && onRatioChange && (
        <div>
          <label className="claude-label">宽高比</label>
          <div className="tag-group">
            {ratios.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onRatioChange(r)}
                className={`tag-item ${ratio === r ? 'active' : ''}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Resolution */}
      <div>
        <label className="claude-label">分辨率</label>
        <div className="tag-group">
          {resolutions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onResolutionChange(r)}
              className={`tag-item ${resolution === r ? 'active' : ''}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      {showDuration && duration !== undefined && onDurationChange && (
        <div>
          <label className="claude-label">时长</label>
          <div className="tag-group">
            {durations.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onDurationChange(d)}
                className={`tag-item ${duration === d ? 'active' : ''}`}
              >
                {d} 秒
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audio */}
      {showAudio && audioSetting !== undefined && onAudioSettingChange && (
        <div>
          <label className="claude-label">声音控制</label>
          <div className="tag-group">
            <button
              type="button"
              onClick={() => onAudioSettingChange('auto')}
              className={`tag-item ${audioSetting === 'auto' ? 'active' : ''}`}
            >
              自动
            </button>
            <button
              type="button"
              onClick={() => onAudioSettingChange('origin')}
              className={`tag-item ${audioSetting === 'origin' ? 'active' : ''}`}
            >
              保留原声
            </button>
          </div>
        </div>
      )}

      {/* Seed + Watermark row */}
      <div className="flex items-end gap-6">
        <div className="flex-1 max-w-[240px]">
          <label className="claude-label">随机种子（可选）</label>
          <input
            type="text"
            placeholder="留空则随机"
            value={seed}
            onChange={(e) => onSeedChange(e.target.value)}
            className="claude-input"
          />
        </div>

        <button
          type="button"
          onClick={() => onWatermarkChange(!watermark)}
          className="toggle-wrap pb-1"
        >
          <div className={`toggle-track ${watermark ? 'on' : ''}`}>
            <div className="toggle-thumb" />
          </div>
          <span className="text-[13px] text-[var(--text-secondary)]">水印</span>
        </button>
      </div>
    </div>
  );
}
