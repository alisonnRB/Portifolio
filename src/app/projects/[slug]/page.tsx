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
  const title = `${project.nome} · ${perfil.nome}`;
  const description = typeof project.resumo === "string" ? project.resumo : project.resumo.pt;
  // A capa do projeto vira a imagem da prévia ao compartilhar o link (LinkedIn, WhatsApp...).
  const images = project.capa ? [{ url: project.capa, alt: project.nome }] : undefined;
  return {
    title,
    description,
    openGraph: { title, description, type: "website", url: `/projects/${project.id}/`, ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images: images.map((image) => image.url) }) },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!PROJECTS.some((project) => project.id === slug)) notFound();
  return <ProjectView key={slug} slug={slug} />;
}
