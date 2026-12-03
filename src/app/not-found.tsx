import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="section-title">404 · GAME OVER</h1>
      <p>Essa fase não existe. / This level doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-red">
        RETRY
      </Link>
    </main>
  );
}
