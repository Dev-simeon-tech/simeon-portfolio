import { type ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";
type AnimatedContainerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function AnimatedContainer({
  children,
  className,
  delay = 0.1,
}: AnimatedContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      initial={
        prefersReducedMotion ? false : { filter: "blur(4px)", y: 8, opacity: 0 }
      }
      whileInView={{ filter: "blur(0px)", y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        delay: prefersReducedMotion ? 0 : delay,
        duration: prefersReducedMotion ? 0 : 0.8,
      }}
    >
      {children}
    </m.div>
  );
}
