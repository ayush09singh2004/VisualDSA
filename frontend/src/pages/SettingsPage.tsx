import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Moon, Sun, LogOut, Trash2 } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/utils/helpers';

export const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-8">
        Settings
      </h1>

      <div className="space-y-6">
        <Card glass>
          <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>
          <p className="text-sm text-gray-400 mb-4">
            Choose your preferred theme
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setTheme('dark')}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all',
                theme === 'dark'
                  ? 'border-primary/50 bg-primary/10 text-primary'
                  : 'border-white/10 text-gray-400 hover:border-white/20'
              )}
            >
              <Moon size={16} />
              Dark
            </button>
            <button
              onClick={() => setTheme('light')}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all',
                theme === 'light'
                  ? 'border-primary/50 bg-primary/10 text-primary'
                  : 'border-white/10 text-gray-400 hover:border-white/20'
              )}
            >
              <Sun size={16} />
              Light
            </button>
          </div>
        </Card>

        <Card glass>
          <h2 className="text-lg font-semibold text-white mb-4">Account</h2>
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={handleLogout}
              className="w-full sm:w-auto"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </Card>

        <Card glass className="border-red-500/20">
          <h2 className="text-lg font-semibold text-red-400 mb-2">
            Danger Zone
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>
          <Button
            variant="danger"
            size="sm"
            onClick={() =>
              toast.error('Account deletion will be available in a future update')
            }
          >
            <Trash2 size={14} />
            Delete Account
          </Button>
        </Card>
      </div>
    </motion.div>
  );
};
