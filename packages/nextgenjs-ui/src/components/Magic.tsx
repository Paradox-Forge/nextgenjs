import { css } from "nextgenjs";
import { Box } from "./Layout.js";
import { Button, type ButtonProps } from "./Button.js";

export function BorderBeam({
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  delay = 0,
}: {
  size?: number;
  duration?: number;
  anchor?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}) {
  const styles = css`
    position: absolute;
    inset: 0;
    pointer-events: none;
    border: ${borderWidth}px solid transparent;
    border-radius: inherit;

    &::after {
      content: "";
      position: absolute;
      inset: -${borderWidth}px;
      border-radius: inherit;
      padding: ${borderWidth}px;
      background: conic-gradient(
        from ${anchor}deg at 50% 50%,
        ${colorFrom} 0%,
        ${colorTo} 50%,
        transparent 100%
      );
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      animation: border-beam ${duration}s linear infinite;
      animation-delay: ${delay}s;
      width: ${size}%;
      aspect-ratio: 1;
    }

    @keyframes border-beam {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  return <div class={styles} />;
}

export function ShinyButton({
  children,
  shinyColor = "rgba(255, 255, 255, 0.2)",
  ...props
}: ButtonProps & { shinyColor?: string }) {
  const shinyStyles = css`
    position: relative;
    overflow: hidden;
    
    &::after {
      content: "";
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        ${shinyColor},
        transparent
      );
      transition: 0.5s;
    }

    &:hover::after {
      left: 100%;
    }
  `;

  return (
    <Button {...props} class={`${shinyStyles} ${props.class ?? ''}`}>
      {children}
    </Button>
  );
}

export function Marquee({
  children,
  direction = "left",
  speed = 20,
  pauseOnHover = true,
  ...boxProps
}: any) {
  const marqueeStyles = css`
    display: flex;
    overflow: hidden;
    user-select: none;
    gap: var(--ng-spacing-4);
    
    .content {
      flex-shrink: 0;
      display: flex;
      gap: var(--ng-spacing-4);
      animation: marquee-${direction} ${speed}s linear infinite;
      ${pauseOnHover ? "&:hover { animation-play-state: paused; }" : ""}
    }

    @keyframes marquee-left {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    @keyframes marquee-right {
      from { transform: translateX(-50%); }
      to { transform: translateX(0); }
    }
  `;

  return (
    <Box class={marqueeStyles} {...boxProps}>
      <div class="content">
        {children}
        {children}
      </div>
    </Box>
  );
}
