import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "out/**", "next-env.d.ts", "assets-source/**"] },
  ...coreWebVitals,
  ...typescript,
  // Os assets já saem otimizados do script; next/image não agrega no export estático.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default eslintConfig;
