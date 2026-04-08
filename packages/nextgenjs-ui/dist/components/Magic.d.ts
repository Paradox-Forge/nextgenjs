import { type ButtonProps } from "./Button.js";
export declare function BorderBeam({ size, duration, anchor, borderWidth, colorFrom, colorTo, delay, }: {
    size?: number;
    duration?: number;
    anchor?: number;
    borderWidth?: number;
    colorFrom?: string;
    colorTo?: string;
    delay?: number;
}): import("nextgenjs").Renderable;
export declare function ShinyButton({ children, shinyColor, ...props }: ButtonProps & {
    shinyColor?: string;
}): import("nextgenjs").Renderable;
export declare function Marquee({ children, direction, speed, pauseOnHover, ...boxProps }: any): import("nextgenjs").Renderable;
//# sourceMappingURL=Magic.d.ts.map