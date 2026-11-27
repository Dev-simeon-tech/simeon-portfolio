import { useContext } from "react";
import { SectionNavContext } from "../context/sectionNav";

export const useSectionNav = () => {
  const ctx = useContext(SectionNavContext);
  if (!ctx)
    throw new Error("useSectionNav must be used within SectionNavProvider");
  return ctx;
};
