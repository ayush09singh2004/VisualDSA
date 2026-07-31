import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { Loader } from '@/components/ui';
import { TOKEN_KEY } from '@/utils/constants';

interface AuthInitializerProps {
  children: ReactNode;
}

export const AuthInitializer = ({ children }: AuthInitializerProps) => {
  const { loadUser, isLoading, token } = useAuthStore();
  const { theme, setTheme } = useThemeStore();

  useEffect(() => {
    setTheme(theme);
    const storedToken = token || localStorage.getItem(TOKEN_KEY);
    if (storedToken) {
      localStorage.setItem(TOKEN_KEY, storedToken);
      loadUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading && (token || localStorage.getItem(TOKEN_KEY))) {
    return <Loader fullScreen text="Loading VisualDSA..." />;
  }

  return <>{children}</>;
};
