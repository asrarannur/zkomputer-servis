/**
 * Reflow-inspired repair-shop landing page, adapted to Z KOMPUTER's verified details.
 * Reference: https://github.com/8bsite/repair-shop-website-template (MIT).
 */
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Gauge,
  MapPin,
  Menu,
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
    "https://wa.me/6282248571187?text=Halo%20Z%20KOMPUTER%2C%20saya%20ingin%20konsultasi%20kendala%20laptop.",
  website: "https://zkomputer.web.id/",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=-5.1579042%2C119.4630589",
  mapsUrl:
    "https://www.google.com/maps/place/Z+KOMPUTER/@-5.1578989,119.460484,17z/data=!3m1!4b1!4m6!3m5!1s0x2dbee30091cadadd:0xcb8911b701d56565!8m2!3d-5.1579042!4d119.4630589!16s%2Fg%2F11s5vg5zrj?entry=ttu",
};

const servicePrompts = [
  {
    index: "01",
    label: "POWER / BOOT",
    title: "Laptop tidak menyala",
    detail:
      "Ceritakan apa yang terjadi saat tombol daya ditekan dan kapan kendala mulai muncul.",
    Icon: Power,
  },
  {
    index: "02",
    label: "SPEED / THERMAL",
    title: "Performa terasa lambat",
    detail:
      "Sampaikan kapan laptop mulai melambat dan aktivitas yang sedang dilakukan.",
    Icon: Gauge,
  },
  {
    index: "03",
    label: "SYSTEM / DEVICE",
    title: "Error atau kendala sistem",
    detail:
      "Tuliskan pesan error atau kirim foto layar bila aman dan memungkinkan.",
    Icon: Cpu,
  },
];

const consultationSteps = [
  {
    title: "Pilih kanal komunikasi",
    detail: "Hubungi Z KOMPUTER lewat WhatsApp atau telepon.",
    action: "Mulai lewat WhatsApp",
    href: BUSINESS.whatsapp,
    external: true,
  },
  {
    title: "Ceritakan gejala laptop",
    detail: "Jelaskan perangkat dan kendala yang Anda alami.",
    action: "Telepon Z KOMPUTER",
    href: BUSINESS.phoneHref,
    external: false,
  },
  {
    title: "Lihat rute ke workshop",
    detail: "Gunakan petunjuk arah saat Anda siap menuju lokasi.",
    action: "Buka petunjuk arah",
    href: BUSINESS.directions,
    external: true,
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
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const activeStepRef = useRef(-1);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    setPageMetadata({
      title: "Servis Laptop & Komputer di Makassar | Z KOMPUTER",
      description:
        "Konsultasikan kendala laptop di Z KOMPUTER, Batua, Makassar. Ceritakan gejala melalui WhatsApp dan dapatkan petunjuk ke workshop.",
      path: "/",
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    if (!timeline || !progress) return;

    let frame = 0;
    let markerCenters: number[] = [];

    const updateProgress = () => {
      frame = 0;
      if (markerCenters.length === 0) return;

      const viewportAnchor = window.scrollY + window.innerHeight * 0.68;
      const first = markerCenters[0];
      const last = markerCenters[markerCenters.length - 1];
      const progressValue =
        last <= first
          ? 1
          : Math.min(1, Math.max(0, (viewportAnchor - first) / (last - first)));
      progress.style.transform = `scaleY(${progressValue})`;

      let nextActiveStep = -1;
      markerCenters.forEach((center, index) => {
        if (viewportAnchor >= center) nextActiveStep = index;
      });
      if (nextActiveStep !== activeStepRef.current) {
        activeStepRef.current = nextActiveStep;
        setActiveStep(nextActiveStep);
      }
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    const measure = () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const listRect = timeline.getBoundingClientRect();
        const markers = stepRefs.current
          .map(step =>
            step?.querySelector<HTMLElement>(".timeline-step__marker")
          )
          .filter(
            (marker): marker is HTMLElement =>
              marker !== null && marker !== undefined
          );
        const markerRects = markers.map(marker =>
          marker.getBoundingClientRect()
        );
        if (markerRects.length === 0) return;

        markerCenters = markerRects.map(
          rect => window.scrollY + rect.top + rect.height / 2
        );
        const firstTop =
          markerRects[0].top + markerRects[0].height / 2 - listRect.top;
        const lastTop =
          markerRects[markerRects.length - 1].top +
          markerRects[markerRects.length - 1].height / 2 -
          listRect.top;
        timeline.style.setProperty("--timeline-start", `${firstTop}px`);
        timeline.style.setProperty(
          "--timeline-length",
          `${Math.max(1, lastTop - firstTop)}px`
        );
        updateProgress();
      });
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(timeline);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    window.addEventListener("load", measure);
    void document.fonts?.ready.then(measure);
    measure();

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  return (
    <div className="site-shell" id="beranda">
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
      >
        <div className="header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a href="#kendala">Kendala</a>
            <a href="#proses">Alur</a>
            <a href="#lokasi">Lokasi</a>
            <a href="/panduan-servis-laptop/">Panduan</a>
          </nav>
          <a
            className="header-contact"
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={15} aria-hidden="true" />
            Konsultasi
          </a>
          <button
            className="menu-trigger"
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <nav
          className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <a href="#kendala" onClick={() => setMenuOpen(false)}>
            Kendala umum
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href="#proses" onClick={() => setMenuOpen(false)}>
            Alur konsultasi
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href="#lokasi" onClick={() => setMenuOpen(false)}>
            Lokasi workshop
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href="/panduan-servis-laptop/" onClick={() => setMenuOpen(false)}>
            Panduan
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Chat WhatsApp
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-section__inner">
            <div className="hero-section__topline">
              <p className="eyebrow hero-eyebrow">
                <span aria-hidden="true" />Z KOMPUTER / MAKASSAR
              </p>
              <span className="hero-coordinate">WORKSHOP / MAKASSAR</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span>Laptop</span>
              <span className="hero-title__second">
                bermasalah<span className="hero-title__question">?</span>
              </span>
              <span className="hero-title__third">mulai dari gejala.</span>
            </h1>

            <div className="hero-intro-grid">
              <p className="hero-description">
                Ceritakan kendala perangkat Anda kepada Z KOMPUTER. Mulai
                konsultasi sebelum menentukan langkah berikutnya.
              </p>
              <div className="hero-actions">
                <a
                  className="button button--signal"
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send size={16} aria-hidden="true" />
                  Ceritakan kendala
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="button button--quiet" href="#lokasi">
                  <MapPin size={16} aria-hidden="true" />
                  Lihat lokasi
                </a>
              </div>
            </div>

            <div className="hero-art">
              <picture>
                <source
                  media="(max-width: 700px)"
                  srcSet="/assets/hero-workbench-960-v2.webp"
                  type="image/webp"
                />
                <img
                  src="/assets/hero-workbench-v2.webp"
                  alt="Ilustrasi area kerja dan pemeriksaan komponen laptop"
                  width={1600}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="hero-art__frame" aria-hidden="true" />
              <span className="hero-art__index" aria-hidden="true">
                ZK / LAPTOP SERVICE
              </span>
              <span className="hero-art__label">
                Ilustrasi pemeriksaan komponen laptop
              </span>
            </div>

            <div className="hero-section__footer">
              <span>01 — KENALI KENDALA</span>
              <a href="#kendala">
                Lihat gejala umum
                <ArrowDown size={14} aria-hidden="true" />
              </a>
              <span>BATUA, MAKASSAR</span>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                Jl. Batua Raya XII A No.36
              </span>
              <span>
                <Phone size={14} aria-hidden="true" />
                {BUSINESS.phone}
              </span>
            </div>
          </div>
        </section>

        <section
          className="service-section section-wrap"
          id="kendala"
          aria-labelledby="service-title"
        >
          <div className="section-kicker">
            <span>01</span>
            <span className="section-kicker__rule" aria-hidden="true" />
            <span className="section-kicker__label">KENALI GEJALA</span>
            <b>ZK</b>
          </div>
          <div className="service-heading">
            <h2 id="service-title">
              Mulai dari apa yang
              <br />
              <em>Anda lihat.</em>
            </h2>
            <p>
              Tak perlu menebak penyebabnya. Pilih gambaran kendala yang paling
              dekat, lalu ceritakan detailnya melalui WhatsApp.
            </p>
          </div>
          <div className="service-list">
            {servicePrompts.map(({ index, label, title, detail, Icon }) => (
              <a
                className="service-item"
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
              >
                <span className="service-index">{index}</span>
                <div>
                  <div className="diagnostic-label">
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </a>
            ))}
          </div>
          <p className="service-resources">
            <a href="/servis-laptop-makassar/">
              Informasi konsultasi servis laptop
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="/panduan-servis-laptop/">
              Baca panduan sebelum menghubungi
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        </section>

        <section
          className="process-section"
          id="proses"
          aria-labelledby="process-title"
        >
          <div className="process-copy">
            <div className="section-kicker section-kicker--dark">
              <span>02</span>
              <span className="section-kicker__rule" aria-hidden="true" />
              <span className="section-kicker__label">ALUR KONSULTASI</span>
              <b>ZK</b>
            </div>
            <h2 id="process-title">
              Dari pesan,
              <br />
              <em>ke petunjuk.</em>
            </h2>
            <p className="process-intro">
              Alur ringkas untuk menghubungi workshop dan menemukan arah ke
              lokasi.
            </p>
            <div className="process-timeline" ref={timelineRef}>
              <div className="process-timeline__rail" aria-hidden="true">
                <span ref={progressRef} />
              </div>
              <ol className="steps-list">
                {consultationSteps.map((step, index) => (
                  <li
                    className={`timeline-step ${activeStep === index ? "timeline-step--active" : ""}`}
                    aria-current={activeStep === index ? "step" : undefined}
                    key={step.title}
                    ref={node => {
                      stepRefs.current[index] = node;
                    }}
                  >
                    <span className="timeline-step__marker" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="timeline-step__body">
                      <span className="timeline-step__eyebrow">
                        LANGKAH {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                      <a
                        href={step.href}
                        target={step.external ? "_blank" : undefined}
                        rel={step.external ? "noopener noreferrer" : undefined}
                      >
                        {step.action}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="process-visual">
            <picture>
              <source
                media="(max-width: 700px)"
                srcSet="/assets/service-detail-700-v2.webp"
                type="image/webp"
              />
              <img
                src="/assets/service-detail-v2.webp"
                alt="Ilustrasi detail komponen laptop"
                width={1100}
                height={1375}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="process-visual__note" aria-hidden="true">
              <Wrench size={15} />
              <span>DETAIL / KOMPONEN</span>
            </div>
            <div className="process-visual__label">
              <span aria-hidden="true" />
              ILUSTRASI KOMPONEN LAPTOP
            </div>
          </div>
        </section>

        <section
          className="location-section section-wrap"
          id="lokasi"
          aria-labelledby="location-title"
        >
          <div className="location-grid">
            <div className="location-copy">
              <div className="section-kicker">
                <span>03</span>
                <span className="section-kicker__rule" aria-hidden="true" />
                <span className="section-kicker__label">LOKASI WORKSHOP</span>
                <b>ZK</b>
              </div>
              <h2 id="location-title">
                Z KOMPUTER
                <br />
                <em>di Batua.</em>
              </h2>
              <p className="location-address">
                Jl. Batua Raya XII A No.36, Batua, Kec. Manggala, Kota Makassar,
                Sulawesi Selatan 90234
              </p>
              <div className="location-hours">
                <Wrench size={17} aria-hidden="true" />
                <span>
                  Jam operasional dapat berubah. Konfirmasi melalui WhatsApp
                  sebelum berkunjung.
                </span>
              </div>
              <div className="location-actions">
                <a
                  className="button button--dark"
                  href={BUSINESS.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={16} aria-hidden="true" />
                  Petunjuk arah
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="text-link"
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Listing Google Maps
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="map-frame location-map">
              <iframe
                title="Peta lokasi Z KOMPUTER di Batua, Makassar"
                src="https://www.google.com/maps?q=-5.1579042%2C119.4630589&z=17&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <span className="location-coordinate" aria-hidden="true">
                BATUA / MAKASSAR
              </span>
            </div>
          </div>
        </section>

        <section className="final-cta" aria-label="Mulai konsultasi">
          <p className="eyebrow">
            <span aria-hidden="true" />
            LANGKAH SELANJUTNYA
          </p>
          <h2>
            Ceritakan gejalanya.
            <br />
            <em>Mulai percakapan.</em>
          </h2>
          <a
            className="button button--signal button--large"
            href={BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={17} aria-hidden="true" />
            Hubungi Z KOMPUTER di WhatsApp
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__top">
          <BrandMark compact />
          <p>Z KOMPUTER · Computer service di Makassar</p>
          <a href={BUSINESS.website} target="_blank" rel="noopener noreferrer">
            zkomputer.web.id
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Z KOMPUTER</span>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a href="/servis-laptop-makassar/">Servis laptop</a>
          <a href="/panduan-servis-laptop/">Panduan</a>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
            Google Maps
          </a>
        </div>
      </footer>
      <a
        className="floating-chat"
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Z KOMPUTER di WhatsApp"
      >
        <Send size={19} fill="currentColor" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
