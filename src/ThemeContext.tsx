import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'lily' | 'blackFlower';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('urwa_theme');
      if (stored === 'lily' || stored === 'blackFlower') return stored;
    }
    return 'lily';
  });

  useEffect(() => {
    sessionStorage.setItem('urwa_theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
