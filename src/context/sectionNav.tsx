import { createContext } from "react";

type ids = "home" | "experience" | "projects" | "stack" | "contact";
type SectionNavContextProps = {
  activeId: ids;
  sectionRefs: React.RefObject<Record<string, HTMLElement | null>>;
  navRefs: React.RefObject<Record<string, HTMLAnchorElement | null>>;
  indicatorStyle: {
    left: number;
    width: number;
  };
};

export const SectionNavContext = createContext<SectionNavContextProps | null>(
  null,
);
