export type TemplateId = "minang" | "sage" | "noir" | "celestial" | "pop";

export interface PortfolioItem {
  id: TemplateId;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  palette: string[];
  cover: string;
  featured?: boolean;
}
