import { jsx as _jsx } from "nextgenjs/jsx-runtime";
import { css } from "nextgenjs";
const shadows = {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};
const getDimension = (val) => {
    if (val === undefined)
        return '';
    return typeof val === 'number' ? `${val}px` : val;
};
const getSpacing = (val) => {
    if (val === undefined)
        return '';
    return typeof val === 'number' ? `var(--ng-spacing-${val})` : val;
};
export function Box({ padding, margin, bg, gradient, color, width, height, minWidth, minHeight, maxWidth, maxHeight, borderRadius, border, display, position, top, right, bottom, left, zIndex, overflow, opacity, shadow, cursor, children, class: className = '', style: inlineStyle = '', onClick, }) {
    const styles = css `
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
    ${shadow ? `box-shadow: ${shadows[shadow] || shadow};` : ''}
    ${cursor ? `cursor: ${cursor};` : ''}
    ${inlineStyle}
  `;
    return (_jsx("div", { class: `${styles} ${className}`, click: onClick, children: children }));
}
export function Flex({ align = 'stretch', justify = 'flex-start', direction = 'row', wrap = 'nowrap', gap, flex, grow, shrink, basis, children, ...boxProps }) {
    const flexStyles = css `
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
    return (_jsx(Box, { class: flexStyles, ...boxProps, children: children }));
}
export function VStack({ spacing = 4, children, ...flexProps }) {
    return (_jsx(Flex, { direction: "column", gap: spacing, ...flexProps, children: children }));
}
export function HStack({ spacing = 4, children, ...flexProps }) {
    return (_jsx(Flex, { direction: "row", gap: spacing, align: "center", ...flexProps, children: children }));
}
export function Grid({ templateColumns, templateRows, templateAreas, autoColumns, autoRows, autoFlow, gap, columnGap, rowGap, alignItems, justifyItems, alignContent, justifyContent, children, ...boxProps }) {
    const gridStyles = css `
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
    return (_jsx(Box, { class: gridStyles, ...boxProps, children: children }));
}
//# sourceMappingURL=Layout.js.map