import { NavLink } from 'react-router-dom';
import {
  PenLine,
  ImagePlus,
  Images,
  Wand2,
  Video,
} from 'lucide-react';

const navItems = [
  { path: '/', label: '文生视频', desc: '文字描述生成', icon: PenLine },
  { path: '/i2v', label: '图生视频', desc: '图片 + 描述', icon: ImagePlus },
  { path: '/r2v', label: '参考生视频', desc: '多图融合生成', icon: Images },
  { path: '/edit', label: '视频编辑', desc: '风格变换替换', icon: Wand2 },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-[var(--surface)] border-r border-[var(--border)] flex flex-col z-50">
      {/* Brand */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center shadow-sm">
            <Video className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <div>
            <span className="font-semibold text-[16px] text-[var(--text-primary)] tracking-tight block leading-tight">
              HappyHorse
            </span>
            <span className="text-[11px] text-[var(--text-muted)] leading-tight">
              AI 视频生成平台
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        <p className="px-3 pt-2 pb-1.5 text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider">
          生成模式
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl text-[14px] font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-[var(--accent)] text-white shadow-sm shadow-[rgba(204,120,92,0.25)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-tertiary)] hover:text-[var(--text-primary)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isActive
                    ? 'bg-white/20'
                    : 'bg-[var(--surface-tertiary)] group-hover:bg-[var(--border)]'
                }`}>
                  <item.icon className={`w-[16px] h-[16px] ${isActive ? 'text-white' : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'}`} strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <span className="block leading-tight">{item.label}</span>
                  <span className={`text-[11px] leading-tight ${
                    isActive ? 'text-white/70' : 'text-[var(--text-muted)]'
                  }`}>
                    {item.desc}
                  </span>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-[var(--success)]" />
          <span className="text-[12px] text-[var(--text-secondary)] font-medium">服务运行中</span>
        </div>
        <p className="text-[11px] text-[var(--text-muted)]">
          Powered by DashScope
        </p>
      </div>
    </aside>
  );
}
