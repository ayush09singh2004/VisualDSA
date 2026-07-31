import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};
