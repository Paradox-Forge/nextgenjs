export interface TextProps {
    as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
    weight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
    color?: string;
    align?: 'left' | 'center' | 'right' | 'justify';
    children?: any;
}
export declare function Text({ as: Tag, size, weight, color, align, children, }: TextProps): import("nextgenjs").Renderable;
//# sourceMappingURL=Text.d.ts.map