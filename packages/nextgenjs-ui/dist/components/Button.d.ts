import { type Accessor } from "nextgenjs";
export interface ButtonProps {
    variant?: 'solid' | 'outline' | 'ghost' | 'gradient';
    size?: 'sm' | 'md' | 'lg';
    colorScheme?: 'primary' | 'gray' | 'success' | 'error' | 'warning' | 'info';
    gradient?: 'primary' | 'ocean' | 'sunset' | 'forest' | 'purple' | 'dark' | string;
    isLoading?: Accessor<boolean> | boolean;
    disabled?: Accessor<boolean> | boolean;
    children?: any;
    onClick?: () => void;
    leftIcon?: any;
    rightIcon?: any;
}
export declare function Button({ variant, size, colorScheme, gradient, isLoading, disabled, children, onClick, leftIcon, rightIcon, }: ButtonProps): import("nextgenjs").Renderable;
//# sourceMappingURL=Button.d.ts.map