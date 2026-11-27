import ProfileIcon from "@/assets/Images/icon-profile.svg?react";
import ExperienceIcon from "@/assets/Images/icon-briefcase.svg?react";
import ProjectsIcon from "@/assets/Images/icon-rocket.svg?react";
import StackIcon from "@/assets/Images/icon-stack.svg?react";
import ContactIcon from "@/assets/Images/icon-contact.svg?react";
import { createElement } from "react";

type Section = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

export const sections: Section[] = [
  { id: "home", label: "Home", icon: createElement(ProfileIcon) },
  { id: "experience", label: "Experience", icon: createElement(ExperienceIcon) },
  { id: "projects", label: "Projects", icon: createElement(ProjectsIcon) },
  { id: "stack", label: "Stack", icon: createElement(StackIcon) },
  { id: "contact", label: "Contact", icon: createElement(ContactIcon) },
];