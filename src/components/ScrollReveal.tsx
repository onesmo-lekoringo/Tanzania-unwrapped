import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-down" | "fade-in" | "zoom-in";
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
}

export const ScrollReveal = ({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 800,
  threshold = 0.01,
  once = true,
}: ScrollRevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [once, threshold]);

  const animations = {
    "fade-up": "translate-y-12 opacity-0",
    "fade-down": "-translate-y-12 opacity-0",
    "fade-in": "opacity-0",
    "zoom-in": "scale-95 opacity-0",
  };

  const revealed = isVisible ? "translate-y-0 opacity-100 scale-100" : animations[animation];

  return (
    <div
      ref={ref}
      className={cn("transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity]", revealed, className)}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};
