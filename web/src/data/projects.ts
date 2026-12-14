import rawProjects from "./projects.json";
import type { Category, Project } from "../types/archive";

export const PROJECTS: Project[] = rawProjects as Project[];

export const CATEGORIES: Category[] = [
  "Games",
  "JS Apps",
  "UI Components",
  "Landing Pages",
  "Layouts",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Games: "#ff8c42",
  "JS Apps": "#57b8ff",
  "UI Components": "#b9ff66",
  "Landing Pages": "#ee8dff",
  Layouts: "#74e7cf",
};
