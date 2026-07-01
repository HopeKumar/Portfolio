import { Variants } from "framer-motion";

export interface NavLink {
  name: string;
  href: string;
}

export interface StatInfo {
  value: string;
  label: string;
}

export interface AnimationProps {
  variants?: Variants;
}
