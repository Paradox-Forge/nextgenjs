export interface BoxProps {
    padding?: string | number;
    margin?: string | number;
    bg?: string;
    gradient?: 'primary' | 'surface' | 'ocean' | 'sunset' | 'forest' | 'purple' | 'dark' | string;
    color?: string;
    width?: string | number;
    height?: string | number;
    minWidth?: string | number;
    minHeight?: string | number;
    maxWidth?: string | number;
    maxHeight?: string | number;
    borderRadius?: string;
    border?: string;
    display?: string;
    position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
    top?: string | number;
    right?: string | number;
    bottom?: string | number;
    left?: string | number;
    zIndex?: number;
    overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
    opacity?: number;
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    cursor?: string;
    children?: any;
    class?: string;
    style?: string;
    onClick?: () => void;
}
export declare function Box({ padding, margin, bg, gradient, color, width, height, minWidth, minHeight, maxWidth, maxHeight, borderRadius, border, display, position, top, right, bottom, left, zIndex, overflow, opacity, shadow, cursor, children, class: className, style: inlineStyle, onClick, }: BoxProps): import("nextgenjs").Renderable;
export interface FlexProps extends BoxProps {
    align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
    justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
    direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
    gap?: string | number;
    flex?: string | number;
    grow?: number;
    shrink?: number;
    basis?: string | number;
}
export declare function Flex({ align, justify, direction, wrap, gap, flex, grow, shrink, basis, children, ...boxProps }: FlexProps): import("nextgenjs").Renderable;
export interface StackProps extends FlexProps {
    spacing?: string | number;
}
export declare function VStack({ spacing, children, ...flexProps }: StackProps): import("nextgenjs").Renderable;
export declare function HStack({ spacing, children, ...flexProps }: StackProps): import("nextgenjs").Renderable;
export interface GridProps extends BoxProps {
    templateColumns?: string;
    templateRows?: string;
    templateAreas?: string;
    autoColumns?: string;
    autoRows?: string;
    autoFlow?: 'row' | 'column' | 'dense' | 'row dense' | 'column dense';
    gap?: string | number;
    columnGap?: string | number;
    rowGap?: string | number;
    alignItems?: 'start' | 'end' | 'center' | 'stretch';
    justifyItems?: 'start' | 'end' | 'center' | 'stretch';
    alignContent?: 'start' | 'end' | 'center' | 'stretch' | 'space-around' | 'space-between' | 'space-evenly';
    justifyContent?: 'start' | 'end' | 'center' | 'stretch' | 'space-around' | 'space-between' | 'space-evenly';
}
export declare function Grid({ templateColumns, templateRows, templateAreas, autoColumns, autoRows, autoFlow, gap, columnGap, rowGap, alignItems, justifyItems, alignContent, justifyContent, children, ...boxProps }: GridProps): import("nextgenjs").Renderable;
//# sourceMappingURL=Layout.d.ts.map