import type { ComponentType } from "react";
import type { TemplateId } from "../types";
import MinangTemplate from "./minang/MinangTemplate";
import SageTemplate from "./SageTemplate";
import NoirTemplate from "./NoirTemplate";
import CelestialTemplate from "./CelestialTemplate";
import PopTemplate from "./PopTemplate";

export const templateMap: Record<TemplateId, ComponentType> = {
  minang: MinangTemplate,
  sage: SageTemplate,
  noir: NoirTemplate,
  celestial: CelestialTemplate,
  pop: PopTemplate,
};
