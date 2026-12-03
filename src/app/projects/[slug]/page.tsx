import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectView from "@/components/ProjectView";
import { PROJECTS } from "@/lib/data/projects";
import { perfil } from "../../../../portfolio.config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);
  if (!project) return {};
  return { title: `${project.nome} · ${perfil.nome}`,
    description: typeof project.resumo === "string" ? project.resumo : project.resumo.pt,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!PROJECTS.some((project) => project.id === slug)) notFound();
  return <ProjectView key={slug} slug={slug} />;
}
