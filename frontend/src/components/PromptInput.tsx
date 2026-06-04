interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export default function PromptInput({
  value,
  onChange,
  placeholder = '描述你想要生成的视频内容...',
  label = '提示词',
}: PromptInputProps) {
  return (
    <div className="animate-fade-in">
      <label className="claude-label">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="claude-input resize-none"
      />
      <div className="flex justify-end mt-1.5">
        <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
          {value.length} 字符
        </span>
      </div>
    </div>
  );
}
