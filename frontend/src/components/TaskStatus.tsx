import { Loader2, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import type { TaskStatus as Status } from '../types';

interface TaskStatusProps {
  status: Status;
  taskId: string;
}

const statusConfig: Record<Status, { icon: React.ElementType; label: string; color: string; bg: string }> = {
  PENDING: { icon: Clock, label: '排队中', color: 'text-[var(--warning)]', bg: 'bg-[rgba(212,160,23,0.08)]' },
  RUNNING: { icon: Loader2, label: '处理中', color: 'text-[var(--accent)]', bg: 'bg-[var(--accent-bg)]' },
  SUCCEEDED: { icon: CheckCircle2, label: '已完成', color: 'text-[var(--success)]', bg: 'bg-[rgba(61,153,112,0.08)]' },
  FAILED: { icon: XCircle, label: '失败', color: 'text-[var(--error)]', bg: 'bg-[rgba(192,57,43,0.08)]' },
  CANCELED: { icon: AlertCircle, label: '已取消', color: 'text-[var(--text-muted)]', bg: 'bg-[var(--surface-tertiary)]' },
  UNKNOWN: { icon: AlertCircle, label: '未知', color: 'text-[var(--text-muted)]', bg: 'bg-[var(--surface-tertiary)]' },
};

export default function TaskStatus({ status, taskId }: TaskStatusProps) {
  const config = statusConfig[status] || statusConfig.UNKNOWN;
  const Icon = config.icon;
  const isRunning = status === 'RUNNING';

  return (
    <div className="claude-card p-5 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-[var(--radius-sm)] ${config.bg} flex items-center justify-center flex-shrink-0`}>
          <Icon
            className={`w-[18px] h-[18px] ${config.color} ${isRunning ? 'animate-spin' : ''}`}
            strokeWidth={1.8}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[var(--text-primary)]">
            {config.label}
          </p>
          <p className="text-[12px] text-[var(--text-muted)] mt-0.5 font-mono truncate">
            {taskId}
          </p>
        </div>
      </div>

      {isRunning && (
        <div className="mt-4">
          <div className="h-1.5 bg-[var(--surface-tertiary)] rounded-full overflow-hidden">
            <div className="h-full bg-[var(--accent)] rounded-full animate-pulse w-2/3" />
          </div>
          <p className="text-[12px] text-[var(--text-muted)] mt-2">
            视频生成通常需要 1-5 分钟，请耐心等待...
          </p>
        </div>
      )}
    </div>
  );
}
