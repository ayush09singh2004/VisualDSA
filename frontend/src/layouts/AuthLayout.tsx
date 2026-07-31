import { Outlet } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-surface flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-surface to-accent/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Code2 size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Visual<span className="text-primary">DSA</span>
            </span>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Master Data Structures
              <br />
              <span className="gradient-text">& Algorithms Visually</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-md">
              Interactive visualizations that make complex algorithms intuitive
              and memorable.
            </p>
          </div>
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} VisualDSA. All rights reserved.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Visual<span className="text-primary">DSA</span>
            </span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
