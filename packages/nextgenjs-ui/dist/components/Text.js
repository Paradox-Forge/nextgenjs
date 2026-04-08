import { jsx as _jsx } from "nextgenjs/jsx-runtime";
import { css } from "nextgenjs";
export function Text({ as: Tag = 'p', size = 'base', weight = 'normal', color, align = 'left', children, }) {
    const styles = css `
    font-family: var(--ng-font-body);
    font-size: var(--ng-font-size-${size});
    font-weight: var(--ng-font-weight-${weight});
    text-align: ${align};
    margin: 0;
    ${color ? `color: ${color};` : ''}
  `;
    return (_jsx(Tag, { class: styles, children: children }));
}
//# sourceMappingURL=Text.js.map