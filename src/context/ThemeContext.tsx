import React, { createContext, useContext, useState, useEffect } from 'react';

export type Theme = 'light' | 'dark';

export interface CustomTokens {
  primaryColor: string;
  secondaryColor: string;
  borderRadius: string;
  fontFamily: string;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  tokens: CustomTokens;
  updateTokens: (newTokens: Partial<CustomTokens>) => void;
  resetTokens: () => void;
}

const defaultTokens: CustomTokens = {
  primaryColor: '#6366f1',
  secondaryColor: '#ec4899',
  borderRadius: '8px',
  fontFamily: "'Inter', sans-serif",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('ui-kit-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Tokens state
  const [tokens, setTokens] = useState<CustomTokens>(() => {
    const saved = localStorage.getItem('ui-kit-custom-tokens');
    return saved ? { ...defaultTokens, ...JSON.parse(saved) } : defaultTokens;
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ui-kit-theme', theme);
  }, [theme]);

  // Apply token variables to document root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', tokens.primaryColor);
    // Auto-calculate hover/active color overrides for primary
    root.style.setProperty('--primary-hover', adjustColorBrightness(tokens.primaryColor, -15));
    root.style.setProperty('--primary-active', adjustColorBrightness(tokens.primaryColor, -25));
    
    root.style.setProperty('--secondary-color', tokens.secondaryColor);
    root.style.setProperty('--secondary-hover', adjustColorBrightness(tokens.secondaryColor, -15));
    root.style.setProperty('--secondary-active', adjustColorBrightness(tokens.secondaryColor, -25));
    
    root.style.setProperty('--radius-base', tokens.borderRadius);
    // Scale radii based on base radius
    const baseVal = parseInt(tokens.borderRadius, 10) || 8;
    root.style.setProperty('--radius-sm', `${Math.max(2, baseVal / 2)}px`);
    root.style.setProperty('--radius-md', `${baseVal}px`);
    root.style.setProperty('--radius-lg', `${baseVal * 1.5}px`);
    root.style.setProperty('--radius-xl', `${baseVal * 2}px`);
    
    root.style.setProperty('--font-sans', tokens.fontFamily);
    
    localStorage.setItem('ui-kit-custom-tokens', JSON.stringify(tokens));
  }, [tokens]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateTokens = (newTokens: Partial<CustomTokens>) => {
    setTokens((prev) => ({ ...prev, ...newTokens }));
  };

  const resetTokens = () => {
    setTokens(defaultTokens);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, tokens, updateTokens, resetTokens }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Helper utility to darken/lighten hex colors for hover states dynamically
function adjustColorBrightness(hex: string, percent: number): string {
  // Validate hex format
  let num = parseInt(hex.replace('#', ''), 16);
  let amt = Math.round(2.55 * percent);
  let R = (num >> 16) + amt;
  let G = ((num >> 8) & 0x00ff) + amt;
  let B = (num & 0x0000ff) + amt;

  return (
    '#' +
    (
      0x1000000 +
      (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 0 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}
