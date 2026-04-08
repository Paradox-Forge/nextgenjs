import { css, type Accessor } from "nextgenjs";
import { Box, Flex, VStack } from "./Layout.js";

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

export function Input({
  placeholder,
  value,
  onInput,
  type = 'text',
  disabled = false,
  isInvalid = false,
  label,
  errorText,
  size = 'md',
  variant = 'outline',
  class: className = '',
}: InputProps) {
  const isD = typeof disabled === 'function' ? disabled : () => disabled;
  const isI = typeof isInvalid === 'function' ? isInvalid : () => isInvalid;
  const val = typeof value === 'function' ? value : () => value ?? '';

  const inputStyles = css`
    width: 100%;
    outline: none;
    transition: all 0.2s;
    font-family: var(--ng-font-body);
    box-sizing: border-box;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      background-color: var(--ng-color-gray-100);
    }

    &::placeholder {
      color: var(--ng-color-gray-400);
    }
  `;

  const sizeStyles = {
    sm: css`padding: 0.25rem 0.5rem; font-size: var(--ng-font-size-xs); height: 32px;`,
    md: css`padding: 0.5rem 0.75rem; font-size: var(--ng-font-size-sm); height: 40px;`,
    lg: css`padding: 0.75rem 1rem; font-size: var(--ng-font-size-base); height: 48px;`,
  };

  const variantStyles = {
    outline: css`
      border: 1px solid ${isI() ? 'var(--ng-color-error)' : 'var(--ng-color-gray-300)'};
      border-radius: var(--ng-radius-md);
      background-color: white;
      &:focus {
        border-color: ${isI() ? 'var(--ng-color-error)' : 'var(--ng-color-primary-500)'};
        box-shadow: 0 0 0 1px ${isI() ? 'var(--ng-color-error)' : 'var(--ng-color-primary-500)'};
      }
    `,
    filled: css`
      border: 1px solid transparent;
      border-radius: var(--ng-radius-md);
      background-color: var(--ng-color-gray-100);
      &:focus {
        background-color: white;
        border-color: var(--ng-color-primary-500);
      }
    `,
    flushed: css`
      border: none;
      border-bottom: 1px solid ${isI() ? 'var(--ng-color-error)' : 'var(--ng-color-gray-300)'};
      padding-left: 0;
      padding-right: 0;
      background-color: transparent;
      &:focus {
        border-bottom-color: var(--ng-color-primary-500);
        box-shadow: 0 1px 0 0 var(--ng-color-primary-500);
      }
    `,
  };

  return (
    <VStack spacing={1} width="100%" align="flex-start">
      {label && (
        <label class={css`font-size: var(--ng-font-size-xs); font-weight: var(--ng-font-weight-medium); color: var(--ng-color-gray-700);`}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={val()}
        disabled={isD()}
        input={(e: any) => onInput?.(e.target.value)}
        class={`${inputStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      />
      {isI() && errorText && (
        <span class={css`font-size: var(--ng-font-size-xs); color: var(--ng-color-error);`}>
          {errorText}
        </span>
      )}
    </VStack>
  );
}

export function Card({ children, ...boxProps }: any) {
  return (
    <Box
      bg="white"
      borderRadius="lg"
      shadow="md"
      padding={6}
      border="1px solid var(--ng-color-gray-100)"
      {...boxProps}
    >
      {children}
    </Box>
  );
}

export function Badge({ children, colorScheme = 'gray', variant = 'subtle', ...boxProps }: any) {
  const badgeStyles = css`
    display: inline-flex;
    align-items: center;
    padding: 0.125rem 0.375rem;
    border-radius: var(--ng-radius-sm);
    font-size: var(--ng-font-size-xs);
    font-weight: var(--ng-font-weight-bold);
    text-transform: uppercase;
  `;

  const variantStyles = {
    solid: css`
      background-color: var(--ng-color-${colorScheme}-500, var(--ng-color-${colorScheme}, #000));
      color: white;
    `,
    subtle: css`
      background-color: var(--ng-color-${colorScheme}-100);
      color: var(--ng-color-${colorScheme}-700);
    `,
    outline: css`
      border: 1px solid var(--ng-color-${colorScheme}-500);
      color: var(--ng-color-${colorScheme}-500);
    `,
  };

  return (
    <span class={`${badgeStyles} ${variantStyles[variant as keyof typeof variantStyles]}`}>
      {children}
    </span>
  );
}

export function Spinner({ size = 'md', color = 'primary', ...boxProps }: any) {
  const sizes = {
    xs: '12px',
    sm: '16px',
    md: '24px',
    lg: '32px',
    xl: '48px',
  };

  const spinnerStyles = css`
    width: ${sizes[size as keyof typeof sizes]};
    height: ${sizes[size as keyof typeof sizes]};
    border: 2px solid var(--ng-color-gray-200);
    border-top-color: var(--ng-color-${color}-500, var(--ng-color-${color}, currentColor));
    border-radius: 50%;
    animation: spin 0.8s linear infinite;

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;

  return <div class={spinnerStyles} {...boxProps} />;
}
