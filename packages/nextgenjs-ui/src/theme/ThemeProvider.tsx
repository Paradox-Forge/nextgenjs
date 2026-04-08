import { defaultTheme, createThemeVariables, type Theme } from './index.js';

export interface ThemeProviderProps {
  theme?: Theme;
  children?: any;
}

export function ThemeProvider({ theme = defaultTheme, children }: ThemeProviderProps) {
  const vars = createThemeVariables(theme);
  const styleString = Object.entries(vars)
    .map(([key, value]) => `${key}: ${value};`)
    .join('\n');

  // We'll inject this into a style tag or a container div
  // For simplicity, we'll return a div that sets these variables
  return (
    <div style={styleString}>
      {children}
    </div>
  );
}
