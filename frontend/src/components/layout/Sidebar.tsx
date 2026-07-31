import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowUpDown,
  Link2,
  Layers,
  ListOrdered,
  GitFork,
  Network,
  Triangle,
  Share2,
  Map,
  Settings,
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const sidebarLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/algorithms/sorting', label: 'Sorting', icon: ArrowUpDown },
  { to: '/algorithms/linked-list', label: 'Linked List', icon: Link2 },
  { to: '/algorithms/stack', label: 'Stack', icon: Layers },
  { to: '/algorithms/queue', label: 'Queue', icon: ListOrdered },
  { to: '/algorithms/binary-tree', label: 'Binary Tree', icon: GitFork },
  { to: '/algorithms/bst', label: 'BST', icon: Network },
  { to: '/algorithms/heap', label: 'Heap', icon: Triangle },
  { to: '/algorithms/graph', label: 'Graph', icon: Share2 },
  { to: '/algorithms/path-finding', label: 'Path Finding', icon: Map },
  { to: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar = ({ isOpen = true, onClose }: SidebarProps) => {
  return (
    <>
      {isOpen && onClose && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64',
          'border-r border-white/10 bg-surface-elevated/80 backdrop-blur-xl',
          'overflow-y-auto transition-transform duration-300',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <nav className="p-4 space-y-1">
          <p className="px-3 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Navigation
          </p>
          {sidebarLinks.map(({ to, label, icon: Icon }, index) => (
            <div key={to}>
              {index === sidebarLinks.length - 1 && (
                <div className="my-3 border-t border-white/5" />
              )}
              <NavLink
                to={to}
                end={to === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  )
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
