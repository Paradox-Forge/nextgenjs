import { css } from "nextgenjs";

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

export function Box({
  padding,
  margin,
  bg,
  gradient,
  color,
  width,
  height,
  borderRadius,
  border,
  display,
  children,
  class: className = '',
  style: inlineStyle = '',
}: BoxProps) {
  const styles = css`
    ${padding ? `padding: ${typeof padding === 'number' ? `var(--ng-spacing-${padding})` : padding};` : ''}
    ${margin ? `margin: ${typeof margin === 'number' ? `var(--ng-spacing-${margin})` : margin};` : ''}
    ${bg ? `background-color: ${bg};` : ''}
    ${gradient ? `background: var(--ng-gradient-${gradient}, ${gradient});` : ''}
    ${color ? `color: ${color};` : ''}
    ${width ? `width: ${typeof width === 'number' ? `${width}px` : width};` : ''}
    ${height ? `height: ${typeof height === 'number' ? `${height}px` : height};` : ''}
    ${borderRadius ? `border-radius: var(--ng-radius-${borderRadius}, ${borderRadius});` : ''}
    ${border ? `border: ${border};` : ''}
    ${display ? `display: ${display};` : ''}
    ${inlineStyle}
  `;

  return (
    <div class={`${styles} ${className}`}>
      {children}
    </div>
  );
}

export interface FlexProps extends BoxProps {
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  gap?: string | number;
}

export function Flex({
  align = 'stretch',
  justify = 'flex-start',
  direction = 'row',
  wrap = 'nowrap',
  gap,
  children,
  ...boxProps
}: FlexProps) {
  const flexStyles = css`
    display: flex;
    align-items: ${align};
    justify-content: ${justify};
    flex-direction: ${direction};
    flex-wrap: ${wrap};
    ${gap ? `gap: ${typeof gap === 'number' ? `var(--ng-spacing-${gap})` : gap};` : ''}
  `;

  return (
    <Box class={flexStyles} {...boxProps}>
      {children}
    </Box>
  );
}

export interface StackProps extends FlexProps {
  spacing?: string | number;
}

export function VStack({ spacing = 4, children, ...flexProps }: StackProps) {
  return (
    <Flex direction="column" gap={spacing} {...flexProps}>
      {children}
    </Flex>
  );
}

export function HStack({ spacing = 4, children, ...flexProps }: StackProps) {
  return (
    <Flex direction="row" gap={spacing} align="center" {...flexProps}>
      {children}
    </Flex>
  );
}
