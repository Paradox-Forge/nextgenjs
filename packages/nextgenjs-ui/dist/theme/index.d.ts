export declare const defaultTheme: {
    colors: {
        primary: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
        };
        gray: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
        };
        success: string;
        error: string;
        warning: string;
        info: string;
        white: string;
        black: string;
    };
    spacing: {
        0: string;
        1: string;
        2: string;
        3: string;
        4: string;
        5: string;
        6: string;
        8: string;
        10: string;
        12: string;
        16: string;
        20: string;
        24: string;
        32: string;
    };
    gradients: {
        primary: string;
        surface: string;
        ocean: string;
        sunset: string;
        forest: string;
        purple: string;
        dark: string;
    };
    radius: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        full: string;
    };
    typography: {
        fonts: {
            body: string;
            heading: string;
            mono: string;
        };
        fontSizes: {
            xs: string;
            sm: string;
            base: string;
            lg: string;
            xl: string;
            '2xl': string;
            '3xl': string;
            '4xl': string;
        };
        fontWeights: {
            thin: string;
            light: string;
            normal: string;
            medium: string;
            semibold: string;
            bold: string;
            extrabold: string;
            black: string;
        };
    };
};
export type Theme = typeof defaultTheme;
export declare function createThemeVariables(theme: Theme): Record<string, string>;
//# sourceMappingURL=index.d.ts.map