import { Play, Download } from 'lucide-react';

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  return (
    <div className="animate-slide-up">
      <div className="claude-card overflow-hidden">
        <div className="relative aspect-video bg-black">
          <video
            src={url}
            controls
            className="w-full h-full"
            poster=""
          >
            你的浏览器不支持视频播放
          </video>
        </div>
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-[rgba(61,153,112,0.08)] flex items-center justify-center">
              <Play className="w-4 h-4 text-[var(--success)]" fill="currentColor" />
            </div>
            <span className="text-[13px] font-medium text-[var(--text-primary)]">生成完成</span>
          </div>
          <a
            href={url}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="claude-btn claude-btn-secondary text-[13px] py-2 px-4 gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            下载视频
          </a>
        </div>
      </div>
    </div>
  );
}
