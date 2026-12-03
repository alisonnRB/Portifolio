import { projetos } from "../../../portfolio.config";

export const PROJECTS = projetos.filter((project) => project.mostrar !== false);
export type Project = (typeof PROJECTS)[number];
