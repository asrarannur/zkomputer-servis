import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <p className="eyebrow">
          <span aria-hidden="true" />Z KOMPUTER / ERROR 404
        </p>
        <h1>404</h1>
        <h2 id="not-found-title">Halaman tidak ditemukan.</h2>
        <p>
          Tautan yang Anda buka mungkin sudah berubah. Kembali ke beranda untuk
          melihat informasi Z KOMPUTER.
        </p>
        <a className="button button--signal" href="/">
          Kembali ke beranda
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
