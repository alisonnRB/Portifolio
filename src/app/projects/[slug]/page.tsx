import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectView from "@/components/ProjectView";
import { PROJECTS } from "@/lib/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: `${project.name} · Álison Batista`, description: project.tagline.pt };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!PROJECTS.some((project) => project.slug === slug)) notFound();
  return <ProjectView key={slug} slug={slug} />;
}
