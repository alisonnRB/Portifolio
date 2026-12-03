/** Título em faixa de cartaz antigo, com estrelas girando. */
export default function Ribbon({ children }: { children: string }) {
  return (
    <div className="ribbon-wrap">
      <span className="ribbon-star" aria-hidden="true">
        ★
      </span>
      <h2 className="ribbon">
        <span>{children}</span>
      </h2>
      <span className="ribbon-star" aria-hidden="true">
        ★
      </span>
    </div>
  );
}
