export interface FadeInProps {
    duration?: number;
    delay?: number;
    children?: any;
}
export declare function FadeIn({ duration, delay, children }: FadeInProps): import("nextgenjs").Renderable;
export interface SlideInProps {
    direction?: 'up' | 'down' | 'left' | 'right';
    duration?: number;
    delay?: number;
    children?: any;
}
export declare function SlideIn({ direction, duration, delay, children }: SlideInProps): import("nextgenjs").Renderable;
export interface BlurInProps {
    duration?: number;
    delay?: number;
    blur?: string;
    children?: any;
}
export declare function BlurIn({ duration, delay, blur, children }: BlurInProps): import("nextgenjs").Renderable;
export interface ScaleInProps {
    duration?: number;
    delay?: number;
    initialScale?: number;
    children?: any;
}
export declare function ScaleIn({ duration, delay, initialScale, children }: ScaleInProps): import("nextgenjs").Renderable;
//# sourceMappingURL=FadeIn.d.ts.map