import { jsx as _jsx, jsxs as _jsxs } from "nextgenjs/jsx-runtime";
import { css } from "nextgenjs";
export function Button({ variant = 'solid', size = 'md', colorScheme = 'primary', gradient = 'primary', isLoading = false, disabled = false, children, onClick, leftIcon, rightIcon, class: className = '', }) {
    const isL = typeof isLoading === 'function' ? isLoading : () => isLoading;
    const isD = typeof disabled === 'function' ? disabled : () => disabled;
    const baseStyles = css `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--ng-font-weight-medium);
    border-radius: var(--ng-radius-md);
    cursor: pointer;
    transition: all 0.2s;
    outline: none;
    border: 1px solid transparent;
    font-family: var(--ng-font-body);
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;
    const sizeStyles = {
        sm: css `padding: 0.25rem 0.5rem; font-size: var(--ng-font-size-xs);`,
        md: css `padding: 0.5rem 1rem; font-size: var(--ng-font-size-sm);`,
        lg: css `padding: 0.75rem 1.5rem; font-size: var(--ng-font-size-base);`,
    };
    const variantStyles = {
        solid: css `
      background-color: var(--ng-color-${colorScheme}-500, var(--ng-color-${colorScheme}, #000));
      color: var(--ng-color-white);
      &:hover:not(:disabled) {
        background-color: var(--ng-color-${colorScheme}-600, var(--ng-color-${colorScheme}, #000));
      }
    `,
        outline: css `
      background-color: transparent;
      border-color: var(--ng-color-${colorScheme}-500, var(--ng-color-${colorScheme}, #000));
      color: var(--ng-color-${colorScheme}-500, var(--ng-color-${colorScheme}, #000));
      &:hover:not(:disabled) {
        background-color: var(--ng-color-${colorScheme}-50);
      }
    `,
        ghost: css `
      background-color: transparent;
      color: var(--ng-color-${colorScheme}-500, var(--ng-color-${colorScheme}, #000));
      &:hover:not(:disabled) {
        background-color: var(--ng-color-${colorScheme}-50);
      }
    `,
        gradient: css `
      background: var(--ng-gradient-${gradient}, ${gradient});
      color: var(--ng-color-white);
      border: none;
      &:hover:not(:disabled) {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      &:active:not(:disabled) {
        transform: translateY(0);
      }
    `,
    };
    return (_jsxs("button", { click: () => !isL() && !isD() && onClick?.(), disabled: isD() || isL(), class: `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`, children: [isL() ? (_jsx("span", { class: css `margin-right: 0.5rem; animation: spin 1s linear infinite;`, children: "\u21BB" })) : leftIcon && (_jsx("span", { class: css `margin-right: 0.5rem;`, children: leftIcon })), children, !isL() && rightIcon && (_jsx("span", { class: css `margin-left: 0.5rem;`, children: rightIcon }))] }));
}
//# sourceMappingURL=Button.js.map