import { colors } from './colors.js';
import { spacing } from './spacing.js';
import { gradients } from './gradients.js';
export const defaultTheme = {
    colors,
    spacing,
    gradients,
    radius: {
        none: '0',
        sm: '0.125rem',
        md: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
    },
    typography: {
        fonts: {
            body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            heading: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        },
        fontSizes: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.125rem',
            xl: '1.25rem',
            '2xl': '1.5rem',
            '3xl': '1.875rem',
            '4xl': '2.25rem',
        },
        fontWeights: {
            thin: '100',
            light: '300',
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
            extrabold: '800',
            black: '900',
        },
    },
};
export function createThemeVariables(theme) {
    const vars = {};
    // Colors
    Object.entries(theme.colors).forEach(([name, value]) => {
        if (typeof value === 'string') {
            vars[`--ng-color-${name}`] = value;
        }
        else {
            Object.entries(value).forEach(([shade, shadeValue]) => {
                vars[`--ng-color-${name}-${shade}`] = shadeValue;
            });
        }
    });
    // Spacing
    Object.entries(theme.spacing).forEach(([name, value]) => {
        vars[`--ng-spacing-${name}`] = value;
    });
    // Gradients
    Object.entries(theme.gradients).forEach(([name, value]) => {
        vars[`--ng-gradient-${name}`] = value;
    });
    // Radius
    Object.entries(theme.radius).forEach(([name, value]) => {
        vars[`--ng-radius-${name}`] = value;
    });
    // Typography
    Object.entries(theme.typography.fonts).forEach(([name, value]) => {
        vars[`--ng-font-${name}`] = value;
    });
    Object.entries(theme.typography.fontSizes).forEach(([name, value]) => {
        vars[`--ng-font-size-${name}`] = value;
    });
    Object.entries(theme.typography.fontWeights).forEach(([name, value]) => {
        vars[`--ng-font-weight-${name}`] = value;
    });
    return vars;
}
//# sourceMappingURL=index.js.map