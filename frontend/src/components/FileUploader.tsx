import { useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Film } from 'lucide-react';

interface FileUploaderProps {
  files: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  label?: string;
  type?: 'image' | 'video';
}

export default function FileUploader({
  files,
  onChange,
  accept = 'image/*',
  multiple = false,
  maxFiles = 1,
  label = '上传文件',
  type = 'image',
}: FileUploaderProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const dropped = Array.from(e.dataTransfer.files);
      const filtered = dropped.filter((f) => f.type.startsWith(type === 'image' ? 'image/' : 'video/'));
      if (multiple) {
        onChange([...files, ...filtered].slice(0, maxFiles));
      } else {
        onChange(filtered.slice(0, 1));
      }
    },
    [files, onChange, multiple, maxFiles, type]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files || []);
      if (multiple) {
        onChange([...files, ...selected].slice(0, maxFiles));
      } else {
        onChange(selected.slice(0, 1));
      }
    },
    [files, onChange, multiple, maxFiles]
  );

  const removeFile = useCallback(
    (index: number) => {
      onChange(files.filter((_, i) => i !== index));
    },
    [files, onChange]
  );

  const isImage = type === 'image';
  const Icon = isImage ? ImageIcon : Film;

  return (
    <div className="animate-fade-in space-y-3">
      <label className="claude-label">{label}</label>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-[var(--radius-sm)] p-8 text-center transition-all duration-200 ${
          files.length > 0
            ? 'border-[var(--accent-border)] bg-[var(--accent-bg)]'
            : 'border-[var(--border)] bg-[var(--surface-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-tertiary)]'
        }`}
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <Icon className="w-8 h-8 mx-auto mb-3 text-[var(--text-muted)]" strokeWidth={1.5} />
        <p className="text-[14px] text-[var(--text-secondary)]">
          拖拽文件到此处，或<span className="text-[var(--accent)] font-medium">点击上传</span>
        </p>
        <p className="text-[12px] text-[var(--text-muted)] mt-1">
          {isImage ? '支持 JPEG、PNG、WEBP' : '支持 MP4、MOV'}
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, idx) => (
            <div
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between px-3 py-2.5 bg-[var(--surface-secondary)] rounded-[var(--radius-sm)] border border-[var(--border)]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isImage && (
                  <img
                    src={URL.createObjectURL(file)}
                    alt=""
                    className="w-10 h-10 rounded-[var(--radius-sm)] object-cover flex-shrink-0"
                  />
                )}
                <span className="text-[13px] text-[var(--text-primary)] truncate">
                  {file.name}
                </span>
              </div>
              <button
                onClick={() => removeFile(idx)}
                className="p-1 rounded-[var(--radius-sm)] hover:bg-[var(--border)] transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4 text-[var(--text-muted)]" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
