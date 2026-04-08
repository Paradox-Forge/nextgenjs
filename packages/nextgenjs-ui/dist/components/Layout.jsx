import { css } from "nextgenjs";
export function Box({ padding, margin, bg, gradient, color, width, height, borderRadius, border, display, children, class: className = '', style: inlineStyle = '', }) {
    const styles = css `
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
    return (<div class={`${styles} ${className}`}>
      {children}
    </div>);
}
export function Flex({ align = 'stretch', justify = 'flex-start', direction = 'row', wrap = 'nowrap', gap, children, ...boxProps }) {
    const flexStyles = css `
    display: flex;
    align-items: ${align};
    justify-content: ${justify};
    flex-direction: ${direction};
    flex-wrap: ${wrap};
    ${gap ? `gap: ${typeof gap === 'number' ? `var(--ng-spacing-${gap})` : gap};` : ''}
  `;
    return (<Box class={flexStyles} {...boxProps}>
      {children}
    </Box>);
}
export function VStack({ spacing = 4, children, ...flexProps }) {
    return (<Flex direction="column" gap={spacing} {...flexProps}>
      {children}
    </Flex>);
}
export function HStack({ spacing = 4, children, ...flexProps }) {
    return (<Flex direction="row" gap={spacing} align="center" {...flexProps}>
      {children}
    </Flex>);
}
//# sourceMappingURL=Layout.jsx.map