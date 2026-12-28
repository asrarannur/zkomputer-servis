/**
 * ScrewFast-inspired service landing page, adapted for Z KOMPUTER.
 * Reference: https://github.com/mearashadowfax/ScrewFast (MIT).
 * Template reviews, client logos, prices, and service claims are not reused.
 */
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Fan,
  Gauge,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Power,
  Send,
  Wrench,
  X,
} from "lucide-react";
import { setPageMetadata } from "@/lib/pageMetadata";

const BUSINESS = {
  phone: "+62 822-4857-1187",
  phoneHref: "tel:+6282248571187",
  whatsapp:
    "https://wa.me/6282248571187?text=Halo%20Z%20KOMPUTER%2C%20saya%20ingin%20konsultasi%20kendala%20laptop%20atau%20komputer.",
  website: "https://zkomputer.web.id/",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=-5.1579042%2C119.4630589",
  mapsUrl:
    "https://www.google.com/maps/place/Z+KOMPUTER/@-5.1578989,119.460484,17z/data=!3m1!4b1!4m6!3m5!1s0x2dbee30091cadadd:0xcb8911b701d56565!8m2!3d-5.1579042!4d119.4630589!16s%2Fg%2F11s5vg5zrj?entry=ttu",
};

const consultationTopics = [
  {
    index: "01",
    title: "Laptop tidak menyala",
    detail:
      "Ceritakan apa yang terjadi saat tombol daya ditekan dan kapan kendala mulai muncul.",
    Icon: Power,
  },
  {
    index: "02",
    title: "Performa terasa lambat",
    detail:
      "Sampaikan kapan laptop mulai melambat dan aktivitas yang sedang dilakukan.",
    Icon: Gauge,
  },
  {
    index: "03",
    title: "Error atau kendala sistem",
    detail:
      "Tuliskan pesan error atau kirim foto layar bila aman dan memungkinkan.",
    Icon: Cpu,
  },
  {
    index: "04",
    title: "Layar blank atau bergaris",
    detail:
      "Jelaskan kondisi layar, misalnya gelap, bergaris, atau tampilan tidak normal saat perangkat dinyalakan.",
    Icon: Monitor,
  },
  {
    index: "05",
    title: "Baterai cepat habis atau tidak mengisi",
    detail:
      "Ceritakan kapan baterai mulai boros atau apakah perangkat hanya menyala saat tersambung charger.",
    Icon: BatteryCharging,
  },
  {
    index: "06",
    title: "Panas berlebih atau kipas berisik",
    detail:
      "Sampaikan kapan perangkat terasa panas dan aktivitas yang sedang berjalan saat itu.",
    Icon: Fan,
  },
];

const consultationSteps = [
  {
    index: "01",
    title: "Hubungi Z KOMPUTER",
    detail: "Pilih WhatsApp atau telepon untuk memulai percakapan.",
  },
  {
    index: "02",
    title: "Ceritakan kendalanya",
    detail: "Jelaskan perangkat dan gejala yang Anda alami.",
  },
  {
    index: "03",
    title: "Lihat lokasi workshop",
    detail: "Gunakan petunjuk arah ke Batua, Makassar bila akan berkunjung.",
  },
];

const workshopPhotos = [
  {
    src: "/assets/maps-owner-mainboard.webp",
    alt: "Papan sirkuit dan alat pemeriksaan di meja kerja Z KOMPUTER",
    caption: "Pemeriksaan komponen",
    position: "center 68%",
    width: 1000,
    height: 1333,
  },
  {
    src: "/assets/maps-owner-silver-laptop.webp",
    alt: "Laptop Lenovo di meja kerja Z KOMPUTER",
    caption: "Laptop di meja kerja",
    position: "center 52%",
    width: 1000,
    height: 1333,
  },
  {
    src: "/assets/maps-owner-msi-laptop.webp",
    alt: "Laptop MSI terbuka di area kerja Z KOMPUTER",
    caption: "Laptop pada area servis",
    position: "center 62%",
    width: 1000,
    height: 1333,
  },
  {
    src: "/assets/maps-owner-workshop-front.webp",
    alt: "Tampak luar workshop dengan papan layanan komputer dan laptop",
    caption: "Tampak luar workshop",
    position: "center 52%",
    width: 1000,
    height: 750,
  },
  {
    src: "/assets/maps-owner-workshop-devices.webp",
    alt: "Beberapa perangkat laptop dan monitor di ruang workshop",
    caption: "Perangkat di workshop",
    position: "center 52%",
    width: 1000,
    height: 751,
  },
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className="brand-mark"
      href="#beranda"
      aria-label="Z KOMPUTER — kembali ke atas"
    >
      <img
        className="brand-mark__icon"
        src="/assets/zkomputer-logo-v2.webp"
        srcSet="/assets/zkomputer-logo-96-v2.webp 96w, /assets/zkomputer-logo-v2.webp 320w"
        sizes="38px"
        alt=""
        width={320}
        height={320}
        decoding="async"
      />
      {!compact && (
        <span className="brand-mark__type">
          <strong>Z KOMPUTER</strong>
          <small>LAPTOP SERVICE</small>
        </span>
      )}
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activePhoto !== null && !dialog.open) dialog.showModal();
  }, [activePhoto]);

  const closeLightbox = () => lightboxRef.current?.close();
  const showPhoto = (index: number) => {
    setActivePhoto((workshopPhotos.length + index) % workshopPhotos.length);
  };

  useEffect(() => {
    setPageMetadata({
      title: "Servis Laptop & Komputer di Makassar | Z KOMPUTER",
      description:
        "Konsultasikan kendala laptop atau komputer di Z KOMPUTER, Batua, Makassar. Hubungi melalui WhatsApp atau telepon, atau lihat lokasi workshop.",
      path: "/",
    });
  }, []);

  return (
    <div className="site-shell landing-page" id="beranda">
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <header className="landing-header">
        <div className="landing-header__inner">
          <BrandMark />
          <nav className="landing-nav" aria-label="Navigasi utama">
            <a href="#kendala">Kendala umum</a>
            <a href="#alur">Alur konsultasi</a>
            <a href="#lokasi">Lokasi</a>
            <a href="/panduan-servis-laptop/">Panduan</a>
            <a href="/kontak/">Kontak</a>
          </nav>
          <a
            className="landing-header__cta"
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={15} aria-hidden="true" />
            Hubungi kami
          </a>
          <button
            ref={menuButtonRef}
            className="landing-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <nav
          className={`landing-mobile-nav ${menuOpen ? "is-open" : ""}`}
          id="landing-mobile-navigation"
          aria-label="Navigasi seluler"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <a href="#kendala" onClick={() => setMenuOpen(false)}>
            Kendala umum <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#alur" onClick={() => setMenuOpen(false)}>
            Alur konsultasi <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#lokasi" onClick={() => setMenuOpen(false)}>
            Lokasi workshop <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="/panduan-servis-laptop/" onClick={() => setMenuOpen(false)}>
            Panduan <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="/kontak/" onClick={() => setMenuOpen(false)}>
            Kontak <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Hubungi via WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="landing-hero" aria-labelledby="landing-hero-title">
          <div className="landing-hero__inner">
            <div className="landing-hero__copy">
              <p className="landing-eyebrow">
                <span aria-hidden="true" />Z KOMPUTER <b>/</b> MAKASSAR
              </p>
              <h1 id="landing-hero-title">
                <span className="landing-hero__title-line">Servis laptop</span>
                <span className="landing-hero__title-line">dan komputer</span>
                <span className="landing-hero__title-line landing-hero__title-line--accent">
                  di Makassar.
                </span>
              </h1>
              <p className="landing-hero__description">
                Konsultasikan kendala perangkat Anda dengan Z KOMPUTER.
                Ceritakan gejalanya untuk memulai percakapan.
              </p>
              <div className="landing-hero__actions">
                <a
                  className="landing-button landing-button--primary"
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send size={17} aria-hidden="true" />
                  Konsultasi via WhatsApp
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="landing-button landing-button--secondary"
                  href="#lokasi"
                >
                  <MapPin size={17} aria-hidden="true" />
                  Lihat lokasi
                </a>
              </div>
              <div className="landing-hero__contact">
                <a href={BUSINESS.phoneHref}>
                  <Phone size={16} aria-hidden="true" />
                  {BUSINESS.phone}
                </a>
                <span>
                  <MapPin size={16} aria-hidden="true" />
                  Batua, Makassar
                </span>
              </div>
            </div>

            <figure className="landing-hero__visual">
              <img
                src="/assets/maps-owner-memory-test.webp"
                srcSet="/assets/maps-owner-memory-test-480.webp 480w, /assets/maps-owner-memory-test-720.webp 720w, /assets/maps-owner-memory-test.webp 1000w"
                sizes="(max-width: 700px) calc(100vw - 2rem), (max-width: 860px) 43vw, 42vw, 546px"
                alt="Kartu diagnostik memori di atas komponen laptop yang sedang diperiksa"
                width={1000}
                height={1333}
                fetchPriority="high"
                decoding="async"
              />
              <span className="landing-hero__image-label">
                Foto workshop Z KOMPUTER
              </span>
              <figcaption>
                <span className="landing-hero__visual-icon">
                  <Wrench size={17} aria-hidden="true" />
                </span>
                <span>
                  <strong>Pemeriksaan komponen</strong>
                  <small>Dokumentasi workshop Z KOMPUTER</small>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          className="landing-gallery landing-container"
          aria-labelledby="landing-gallery-title"
        >
          <div className="landing-section-heading">
            <div>
              <p className="landing-eyebrow landing-eyebrow--muted">
                DOKUMENTASI WORKSHOP
              </p>
              <h2 id="landing-gallery-title">
                Aktivitas dan perangkat di workshop.
              </h2>
            </div>
            <p>
              Foto dokumentasi yang dipublikasikan pada profil Google Maps Z
              KOMPUTER.
            </p>
          </div>
          <div className="landing-gallery-grid">
            {workshopPhotos.map((photo, index) => (
              <figure className="landing-gallery-card" key={photo.src}>
                <button
                  type="button"
                  className="landing-gallery-card__button"
                  onClick={() => setActivePhoto(index)}
                  aria-label={`Perbesar foto: ${photo.caption}`}
                >
                  <img
                    src={photo.src}
                    srcSet={`${photo.src.replace(".webp", "-480.webp")} 480w, ${photo.src.replace(".webp", "-720.webp")} 720w, ${photo.src} 1000w`}
                    sizes={
                      index === 0
                        ? "(max-width: 700px) calc(100vw - 2rem), (max-width: 860px) calc(50vw - 1.5rem), 593px"
                        : "(max-width: 700px) calc(50vw - 1.25rem), (max-width: 860px) calc(25vw - 1.5rem), 289px"
                    }
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: photo.position }}
                  />
                </button>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          className="landing-topics landing-container"
          id="kendala"
          aria-labelledby="landing-topics-title"
        >
          <div className="landing-section-heading">
            <div>
              <p className="landing-eyebrow landing-eyebrow--muted">
                KENDALA UMUM
              </p>
              <h2 id="landing-topics-title">
                Apa yang terjadi pada perangkat Anda?
              </h2>
            </div>
            <p>
              Pilih gambaran yang paling dekat lalu ceritakan detailnya. Ini
              membantu memulai konsultasi, bukan diagnosis.
            </p>
          </div>
          <div className="landing-topic-grid">
            {consultationTopics.map(({ index, title, detail, Icon }) => {
              const message = encodeURIComponent(
                `Halo Z KOMPUTER, saya ingin konsultasi. Kendala yang saya alami: ${title}.`
              );
              return (
                <a
                  className="landing-topic-card"
                  href={`https://wa.me/6282248571187?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={index}
                >
                  <span className="landing-topic-card__top">
                    <span className="landing-topic-card__icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span>{index}</span>
                  </span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <span className="landing-topic-card__link">
                    Ceritakan kendala
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
          <div className="landing-resource-links">
            <a href="/servis-laptop-makassar/">
              Informasi konsultasi servis laptop
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="/panduan-servis-laptop/">
              Panduan sebelum menghubungi
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="landing-process"
          id="alur"
          aria-labelledby="landing-process-title"
        >
          <div className="landing-container">
            <div className="landing-section-heading landing-section-heading--process">
              <div>
                <p className="landing-eyebrow landing-eyebrow--on-dark">
                  ALUR KONSULTASI
                </p>
                <h2 id="landing-process-title">Langkah awal yang sederhana.</h2>
              </div>
              <p>
                Hubungi Z KOMPUTER, sampaikan kendala, lalu lihat lokasi
                workshop jika Anda akan berkunjung.
              </p>
            </div>
            <ol className="landing-step-grid">
              {consultationSteps.map(step => (
                <li className="landing-step-card" key={step.index}>
                  <span className="landing-step-card__index">{step.index}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="landing-location landing-container"
          id="lokasi"
          aria-labelledby="landing-location-title"
        >
          <div className="landing-location__copy">
            <p className="landing-eyebrow landing-eyebrow--muted">
              LOKASI WORKSHOP
            </p>
            <h2 id="landing-location-title">Temukan Z KOMPUTER di Batua.</h2>
            <p className="landing-location__address">
              Jl. Batua Raya XII A No.36, Batua, Kec. Manggala, Kota Makassar,
              Sulawesi Selatan 90234
            </p>
            <p className="landing-location__note">
              Jam operasional dapat berubah. Silakan konfirmasi melalui WhatsApp
              sebelum berkunjung.
            </p>
            <div className="landing-location__actions">
              <a
                className="landing-button landing-button--primary"
                href={BUSINESS.directions}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={17} aria-hidden="true" />
                Petunjuk arah
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="landing-text-link"
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Listing Google Maps
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="landing-map">
            <iframe
              title="Peta lokasi Z KOMPUTER di Batua, Makassar"
              src="https://www.google.com/maps?q=-5.1579042%2C119.4630589&z=17&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        <section className="landing-contact-band" aria-label="Mulai konsultasi">
          <div>
            <p className="landing-eyebrow landing-eyebrow--muted">
              BUTUH MENGHUBUNGI KAMI?
            </p>
            <h2>Ceritakan kendala perangkat Anda.</h2>
          </div>
          <a
            className="landing-button landing-button--primary"
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={17} aria-hidden="true" />
            Hubungi Z KOMPUTER
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </main>

      <footer className="site-footer landing-footer">
        <div className="site-footer__top">
          <BrandMark compact />
          <p>Z KOMPUTER · Computer service di Makassar</p>
          <a href={BUSINESS.website}>
            zkomputer.web.id
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Z KOMPUTER</span>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a href="/servis-laptop-makassar/">Servis laptop</a>
          <a href="/panduan-servis-laptop/">Panduan</a>
          <a href="/kontak/">Kontak</a>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
            Google Maps
          </a>
        </div>
      </footer>
      <dialog
        ref={lightboxRef}
        className="landing-lightbox"
        aria-labelledby="landing-lightbox-caption"
        onClose={() => setActivePhoto(null)}
        onClick={event => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        onKeyDown={event => {
          if (activePhoto === null) return;
          if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
          if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
        }}
      >
        {activePhoto !== null && (
          <div className="landing-lightbox__inner">
            <button
              type="button"
              className="landing-lightbox__close"
              onClick={closeLightbox}
              aria-label="Tutup foto"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <img
              className="landing-lightbox__image"
              src={workshopPhotos[activePhoto].src}
              srcSet={`${workshopPhotos[activePhoto].src.replace(".webp", "-720.webp")} 720w, ${workshopPhotos[activePhoto].src} 1000w`}
              sizes="(max-width: 900px) 92vw, 736px"
              alt={workshopPhotos[activePhoto].alt}
              width={workshopPhotos[activePhoto].width}
              height={workshopPhotos[activePhoto].height}
              decoding="async"
            />
            <div className="landing-lightbox__footer">
              <span id="landing-lightbox-caption">
                {workshopPhotos[activePhoto].caption}
              </span>
              <div className="landing-lightbox__nav">
                <button
                  type="button"
                  onClick={() => showPhoto(activePhoto - 1)}
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span aria-live="polite">
                  {activePhoto + 1} / {workshopPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => showPhoto(activePhoto + 1)}
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
      <a
        className="floating-chat landing-floating-chat"
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Z KOMPUTER di WhatsApp"
      >
        <Send size={18} fill="currentColor" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
