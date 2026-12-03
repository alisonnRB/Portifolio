import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: o build gera a pasta out/, servida por nginx no Docker.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // não gerar AGENTS.md automaticamente dentro do projeto
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
