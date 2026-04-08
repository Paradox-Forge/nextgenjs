import { css } from "nextgenjs";

export interface TextProps {
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  weight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  color?: string;
  align?: 'left' | 'center' | 'right' | 'justify';
  children?: any;
}

export function Text({
  as: Tag = 'p',
  size = 'base',
  weight = 'normal',
  color,
  align = 'left',
  children,
}: TextProps) {
  const styles = css`
    font-family: var(--ng-font-body);
    font-size: var(--ng-font-size-${size});
    font-weight: var(--ng-font-weight-${weight});
    text-align: ${align};
    margin: 0;
    ${color ? `color: ${color};` : ''}
  `;

  return (
    <Tag class={styles}>
      {children}
    </Tag>
  );
}
