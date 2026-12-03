import type { CSSProperties } from "react";

type Props = {
  /** nome do arquivo em /img, sem extensão */
  image: string;
  /** proporção largura/altura do arquivo */
  ratio: number;
  /** altura da faixa: use unidades absolutas ou de viewport (svh); "%" distorce o ladrilho */
  height: string;
  bottom?: string;
  /** segundos para percorrer um ladrilho */
  duration: number;
  reverse?: boolean;
  offset?: number;
  z?: number;
  opacity?: number;
};

/**
 * Camada de cenário em loop contínuo. Anima apenas `transform` (roda na GPU):
 * a faixa anda exatamente um ladrilho e recomeça, sem emenda visível.
 */
export default function Parallax({ image, ratio, height, bottom = "0", duration, reverse, offset = 0, z = 0, opacity = 1 }: Props) {
  const style = {
    "--tile": `calc(${height} * ${ratio})`,
    height,
    bottom,
    zIndex: z,
    opacity,
    backgroundImage: `url(/img/${image}.webp)`,
    animationDuration: `${duration}s`,
    animationDelay: `-${offset}s`,
    animationDirection: reverse ? "reverse" : "normal",
  } as CSSProperties;

  return <div aria-hidden="true" className="parallax" style={style} />;
}
