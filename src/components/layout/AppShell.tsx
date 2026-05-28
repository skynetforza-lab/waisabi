import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function AppShell() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F8F9FA] dark:bg-[#0F172A]">
      <Sidebar />
      <main className="flex-1 overflow-hidden bg-[#F8F9FA] dark:bg-[#0F172A] flex flex-col h-full">
        <div className="flex-1 overflow-hidden h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
