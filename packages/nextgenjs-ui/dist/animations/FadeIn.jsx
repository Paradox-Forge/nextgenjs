import { css } from "nextgenjs";
export function FadeIn({ duration = 0.5, delay = 0, children }) {
    const styles = css `
    animation: fadeIn ${duration}s ease-in-out ${delay}s forwards;
    opacity: 0;
    
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
    return (<div class={styles}>
      {children}
    </div>);
}
//# sourceMappingURL=FadeIn.jsx.map