import { type Accessor } from "nextgenjs";
export interface InputProps {
    placeholder?: string;
    value?: Accessor<string> | string;
    onInput?: (val: string) => void;
    type?: 'text' | 'password' | 'email' | 'number' | 'tel';
    disabled?: Accessor<boolean> | boolean;
    isInvalid?: Accessor<boolean> | boolean;
    label?: string;
    errorText?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outline' | 'filled' | 'flushed';
    class?: string;
}
export declare function Input({ placeholder, value, onInput, type, disabled, isInvalid, label, errorText, size, variant, class: className, }: InputProps): import("nextgenjs").Renderable;
export declare function Card({ children, ...boxProps }: any): import("nextgenjs").Renderable;
export declare function Badge({ children, colorScheme, variant, ...boxProps }: any): import("nextgenjs").Renderable;
export declare function Spinner({ size, color, ...boxProps }: any): import("nextgenjs").Renderable;
//# sourceMappingURL=DataEntry.d.ts.map