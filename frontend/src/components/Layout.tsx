import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-[var(--surface-secondary)]">
      <Sidebar />
      <main className="flex-1 ml-[256px]">
        <div className="max-w-[880px] mx-auto px-10 py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
