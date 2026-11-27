import { SectionNavContext } from "../context/sectionNav";
import { useEffect, useRef, useState } from "react";
import { sections } from "../utils/section";

type ids = "home" | "experience" | "projects" | "stack" | "contact";

export const SectionNavProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activeId, setActiveId] = useState<ids>("home");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const navRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
  }>({ left: 0, width: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              ["home", "experience", "projects", "stack", "contact"].includes(
                entry.target.id,
              )
            ) {
              setActiveId(entry.target.id as ids);
            }
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }, // active when 50% visible
    );

    sections.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = navRefs.current[activeId];
      if (activeEl) {
        const rect = activeEl.getBoundingClientRect();
        const parentRect =
          activeEl.parentElement?.parentElement?.getBoundingClientRect();
        if (parentRect) {
          setIndicatorStyle({
            left: rect.left - parentRect.left,
            width: rect.width,
          });
        }
      }
    };
    requestAnimationFrame(updateIndicator);
  }, [activeId]);

  const value = {
    activeId,
    sectionRefs,
    navRefs,
    indicatorStyle,
  };
  return (
    <SectionNavContext.Provider value={value}>
      {children}
    </SectionNavContext.Provider>
  );
};
