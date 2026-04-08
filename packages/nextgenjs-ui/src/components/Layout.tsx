import { css } from "nextgenjs";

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

const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};

const getDimension = (val?: string | number) => {
  if (val === undefined) return '';
  return typeof val === 'number' ? `${val}px` : val;
};

const getSpacing = (val?: string | number) => {
  if (val === undefined) return '';
  return typeof val === 'number' ? `var(--ng-spacing-${val})` : val;
};

export function Box({
  padding,
  margin,
  bg,
  gradient,
  color,
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  borderRadius,
  border,
  display,
  position,
  top,
  right,
  bottom,
  left,
  zIndex,
  overflow,
  opacity,
  shadow,
  cursor,
  children,
  class: className = '',
  style: inlineStyle = '',
  onClick,
}: BoxProps) {
  const styles = css`
    box-sizing: border-box;
    ${padding !== undefined ? `padding: ${getSpacing(padding)};` : ''}
    ${margin !== undefined ? `margin: ${getSpacing(margin)};` : ''}
    ${bg ? `background-color: ${bg};` : ''}
    ${gradient ? `background: var(--ng-gradient-${gradient}, ${gradient});` : ''}
    ${color ? `color: ${color};` : ''}
    ${width !== undefined ? `width: ${getDimension(width)};` : ''}
    ${height !== undefined ? `height: ${getDimension(height)};` : ''}
    ${minWidth !== undefined ? `min-width: ${getDimension(minWidth)};` : ''}
    ${minHeight !== undefined ? `min-height: ${getDimension(minHeight)};` : ''}
    ${maxWidth !== undefined ? `max-width: ${getDimension(maxWidth)};` : ''}
    ${maxHeight !== undefined ? `max-height: ${getDimension(maxHeight)};` : ''}
    ${borderRadius ? `border-radius: var(--ng-radius-${borderRadius}, ${borderRadius});` : ''}
    ${border ? `border: ${border};` : ''}
    ${display ? `display: ${display};` : ''}
    ${position ? `position: ${position};` : ''}
    ${top !== undefined ? `top: ${getDimension(top)};` : ''}
    ${right !== undefined ? `right: ${getDimension(right)};` : ''}
    ${bottom !== undefined ? `bottom: ${getDimension(bottom)};` : ''}
    ${left !== undefined ? `left: ${getDimension(left)};` : ''}
    ${zIndex !== undefined ? `z-index: ${zIndex};` : ''}
    ${overflow ? `overflow: ${overflow};` : ''}
    ${opacity !== undefined ? `opacity: ${opacity};` : ''}
    ${shadow ? `box-shadow: ${shadows[shadow as keyof typeof shadows] || shadow};` : ''}
    ${cursor ? `cursor: ${cursor};` : ''}
    ${inlineStyle}
  `;

  return (
    <div class={`${styles} ${className}`} click={onClick}>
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
  flex?: string | number;
  grow?: number;
  shrink?: number;
  basis?: string | number;
}

export function Flex({
  align = 'stretch',
  justify = 'flex-start',
  direction = 'row',
  wrap = 'nowrap',
  gap,
  flex,
  grow,
  shrink,
  basis,
  children,
  ...boxProps
}: FlexProps) {
  const flexStyles = css`
    display: flex;
    align-items: ${align};
    justify-content: ${justify};
    flex-direction: ${direction};
    flex-wrap: ${wrap};
    ${gap !== undefined ? `gap: ${getSpacing(gap)};` : ''}
    ${flex !== undefined ? `flex: ${flex};` : ''}
    ${grow !== undefined ? `flex-grow: ${grow};` : ''}
    ${shrink !== undefined ? `flex-shrink: ${shrink};` : ''}
    ${basis !== undefined ? `flex-basis: ${getDimension(basis)};` : ''}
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

export function Grid({
  templateColumns,
  templateRows,
  templateAreas,
  autoColumns,
  autoRows,
  autoFlow,
  gap,
  columnGap,
  rowGap,
  alignItems,
  justifyItems,
  alignContent,
  justifyContent,
  children,
  ...boxProps
}: GridProps) {
  const gridStyles = css`
    display: grid;
    ${templateColumns ? `grid-template-columns: ${templateColumns};` : ''}
    ${templateRows ? `grid-template-rows: ${templateRows};` : ''}
    ${templateAreas ? `grid-template-areas: ${templateAreas};` : ''}
    ${autoColumns ? `grid-auto-columns: ${autoColumns};` : ''}
    ${autoRows ? `grid-auto-rows: ${autoRows};` : ''}
    ${autoFlow ? `grid-auto-flow: ${autoFlow};` : ''}
    ${gap !== undefined ? `gap: ${getSpacing(gap)};` : ''}
    ${columnGap !== undefined ? `column-gap: ${getSpacing(columnGap)};` : ''}
    ${rowGap !== undefined ? `row-gap: ${getSpacing(rowGap)};` : ''}
    ${alignItems ? `align-items: ${alignItems};` : ''}
    ${justifyItems ? `justify-items: ${justifyItems};` : ''}
    ${alignContent ? `align-content: ${alignContent};` : ''}
    ${justifyContent ? `justify-content: ${justifyContent};` : ''}
  `;

  return (
    <Box class={gridStyles} {...boxProps}>
      {children}
    </Box>
  );
}
