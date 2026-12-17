"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { setupPageScroll } from "./page-scroll";
import { animateHero } from "./motion";
import { HeroLoading, useHeroReady } from "./hero-loading";
import TopMenu from "./top-menu";
import OurStory from "./our-story";
import News from "./news";
import AppCta from "./app-cta";
import Testimonials from "./testimonials";

const links = [
  ["Menu", "#menu"],
  ["Cerita Kami", "#our-story"],
  ["Berita", "#news"],
  ["Galeri", "https://www.instagram.com/fore.coffee/"],
  ["Cari Gerai", "https://fore.coffee/store/"],
];
function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a className="brand" href="#hero" onClick={() => setOpen(false)}>
        <Image
          src="/logo-fore.png"
          alt="Fore Coffee"
          width={266}
          height={91}
          unoptimized
        />
      </a>
      <button
        className="toggle"
        ref={toggle}
        aria-label="Navigasi"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      />
      <nav id="navigation" className={open ? "open" : ""}>
        {links.map(([label, url]) => (
          <a key={label} href={url} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="pill solid" href="#app" onClick={() => setOpen(false)}>
          Unduh Aplikasi
        </a>
      </nav>
    </header>
  );
}

function PageProgress() {
  const bar = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const indicator = bar.current!;
    let range = 0;

    function update() {
      const y = Math.max(0, window.scrollY);
      indicator.value = range - y <= 1 ? 1 : y / range;
    }

    // Pinned sections and the order summary can change the page height.
    function measure() {
      range = root.scrollHeight - root.clientHeight;
      update();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <progress
      className="progress"
      ref={bar}
      aria-label="Progres gulir halaman"
      max={1}
    />
  );
}

export default function Home() {
  const hero = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const ready = useHeroReady();
  useEffect(() => {
    if (!ready) return;
    const cleanup = animateHero(hero.current!, () => setPlaying(false));
    // Restore direct links after the pinned sections have reserved their space.
    let stopScroll: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
      stopScroll = setupPageScroll(hero.current!.closest("main")!);
      const id = window.location.hash.slice(1);
      if (["menu", "our-story", "news", "app", "testimoni"].includes(id)) {
        document.getElementById(id)?.scrollIntoView();
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      stopScroll?.();
      cleanup();
    };
  }, [ready]);

  return (
    <>
      <HeroLoading ready={ready} />
      <main>
        <div id="hero" ref={hero}>
          <Header />
          <div className="intro">
            <h1 lang="en">
              <span>
                Grind <em>The</em>
              </span>{" "}
              <span>Essentials</span>
            </h1>
            <div className="product">
              <Image
                src="/assets/images/fore-cup.webp"
                alt="Latte Fore Coffee dengan motif hati"
                width={900}
                height={1170}
                preload
                unoptimized
              />
              <div className="decorations" aria-hidden="true">
                {["bean", "bean", "bean", "ice", "ice", "spark"].map(
                  (kind, i) => (
                    <i className={kind} key={i} />
                  ),
                )}
              </div>
            </div>
            <p className="description">
              <span className="block">
                Dibuat dari biji kopi Indonesia pilihan untuk pengalaman minum
                kopi terbaik setiap hari.
              </span>
            </p>
          </div>
          <div className="chapter competition">
            <div className="caption">
              <h2 lang="en">
                Fore Grind Master <em>2023</em>
              </h2>
              <p>
                Kompetisi tahunan bergengsi untuk barista Fore Coffee di seluruh
                Indonesia.
              </p>
            </div>
            <div className="video">
              {playing ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/VyRXUnCSXUM?autoplay=1&rel=0"
                  title="Fore Grind Master 2023"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  className="play"
                  type="button"
                  aria-label="Putar video Fore Grind Master 2023"
                  onClick={() => setPlaying(true)}
                />
              )}
              <a
                href="https://www.youtube.com/watch?v=VyRXUnCSXUM"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tonton di YouTube ↗
              </a>
            </div>
          </div>
          <div className="chapter sustainability">
            <div className="caption">
              <h2 lang="en">
                The 1st Fore Coffee Store <em>That Embraces Sustainability</em>
              </h2>
              <p>
                Dibuat dari 450 kg plastik daur ulang, berlokasi di Kuningan
                City, Jakarta.
              </p>
              <div className="chips" aria-hidden="true">
                <span>450 kg plastik daur ulang</span>
                <span>Kuningan City, Jakarta</span>
              </div>
            </div>
            <div className="store">
              <Image
                src="/assets/images/fore-store.webp"
                width={835}
                height={799}
                alt="Gerai Fore Coffee di Kuningan City, Jakarta"
                unoptimized
              />
            </div>
          </div>
          <div className="controls">
            <span>Scroll ke bawah ↓</span>
            <button type="button" className="pill solid">
              Putar otomatis
            </button>
          </div>
        </div>
        <TopMenu ready={ready} />
        <OurStory />
        <News />
        <AppCta />
        <Testimonials />
      </main>
      {ready && <PageProgress />}
    </>
  );
}
