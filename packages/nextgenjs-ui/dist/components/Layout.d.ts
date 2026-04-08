export interface BoxProps {
    padding?: string | number;
    margin?: string | number;
    bg?: string;
    gradient?: 'primary' | 'surface' | 'ocean' | 'sunset' | 'forest' | 'purple' | 'dark' | string;
    color?: string;
    width?: string | number;
    height?: string | number;
    borderRadius?: string;
    border?: string;
    display?: string;
    children?: any;
    class?: string;
    style?: string;
}
export declare function Box({ padding, margin, bg, gradient, color, width, height, borderRadius, border, display, children, class: className, style: inlineStyle, }: BoxProps): import("nextgenjs").Renderable;
export interface FlexProps extends BoxProps {
    align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
    justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
    direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
    gap?: string | number;
}
export declare function Flex({ align, justify, direction, wrap, gap, children, ...boxProps }: FlexProps): import("nextgenjs").Renderable;
export interface StackProps extends FlexProps {
    spacing?: string | number;
}
export declare function VStack({ spacing, children, ...flexProps }: StackProps): import("nextgenjs").Renderable;
export declare function HStack({ spacing, children, ...flexProps }: StackProps): import("nextgenjs").Renderable;
//# sourceMappingURL=Layout.d.ts.map