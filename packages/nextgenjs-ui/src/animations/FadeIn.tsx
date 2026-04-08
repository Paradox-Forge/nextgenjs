import { css } from "nextgenjs";

export interface FadeInProps {
  duration?: number;
  delay?: number;
  children?: any;
}

export function FadeIn({ duration = 0.5, delay = 0, children }: FadeInProps) {
  const styles = css`
    animation: fadeIn ${duration}s ease-in-out ${delay}s forwards;
    opacity: 0;
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `;

  return <div class={styles}>{children}</div>;
}

export interface SlideInProps {
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  delay?: number;
  children?: any;
}

export function SlideIn({ direction = 'up', duration = 0.5, delay = 0, children }: SlideInProps) {
  const translations = {
    up: 'translateY(20px)',
    down: 'translateY(-20px)',
    left: 'translateX(20px)',
    right: 'translateX(-20px)',
  };

  const styles = css`
    animation: slideIn ${duration}s ease-out ${delay}s forwards;
    opacity: 0;
    transform: ${translations[direction]};
    
    @keyframes slideIn {
      to {
        opacity: 1;
        transform: translate(0, 0);
      }
    }
  `;

  return <div class={styles}>{children}</div>;
}

export interface BlurInProps {
  duration?: number;
  delay?: number;
  blur?: string;
  children?: any;
}

export function BlurIn({ duration = 0.5, delay = 0, blur = '10px', children }: BlurInProps) {
  const styles = css`
    animation: blurIn ${duration}s ease-out ${delay}s forwards;
    filter: blur(${blur});
    opacity: 0;
    
    @keyframes blurIn {
      to {
        filter: blur(0);
        opacity: 1;
      }
    }
  `;

  return <div class={styles}>{children}</div>;
}

export interface ScaleInProps {
  duration?: number;
  delay?: number;
  initialScale?: number;
  children?: any;
}

export function ScaleIn({ duration = 0.5, delay = 0, initialScale = 0.8, children }: ScaleInProps) {
  const styles = css`
    animation: scaleIn ${duration}s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}s forwards;
    opacity: 0;
    transform: scale(${initialScale});
    
    @keyframes scaleIn {
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `;

  return <div class={styles}>{children}</div>;
}
