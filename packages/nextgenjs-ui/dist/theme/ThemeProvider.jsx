import { defaultTheme, createThemeVariables } from './index.js';
export function ThemeProvider({ theme = defaultTheme, children }) {
    const vars = createThemeVariables(theme);
    const styleString = Object.entries(vars)
        .map(([key, value]) => `${key}: ${value};`)
        .join('\n');
    // We'll inject this into a style tag or a container div
    // For simplicity, we'll return a div that sets these variables
    return (<div style={styleString}>
      {children}
    </div>);
}
//# sourceMappingURL=ThemeProvider.jsx.map