export type Category =
  | "Games"
  | "JS Apps"
  | "UI Components"
  | "Landing Pages"
  | "Layouts";

export type Project = {
  id: number;
  title: string;
  category: Category;
  description: string;
  year: number;
  tags: string[];
  path: string;
  featured?: boolean;
};

export type NoteMeta = {
  id: string;
  title: string;
  filename: string;
  path: string;
};

export type Viewport = "desktop" | "tablet" | "mobile";
