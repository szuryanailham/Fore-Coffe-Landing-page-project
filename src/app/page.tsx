"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animateHero } from "./motion";
import { HeroLoading, useHeroReady } from "./hero-loading";

const menu = "https://fore.coffee/menu/";
const download = "https://fore.coffee/download-apps/";
const links = [
  ["Menu", menu],
  ["Cerita Kami", "https://fore.coffee/about-us/"],
  ["Berita", "https://fore.coffee/forenews/"],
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
          <a key={label} href={url}>
            {label}
          </a>
        ))}
        <a className="pill solid" href={download}>
          Unduh Aplikasi
        </a>
      </nav>
    </header>
  );
}

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const ready = useHeroReady();
  useEffect(() => {
    if (ready) return animateHero(hero.current!, () => setPlaying(false));
  }, [ready]);

  return (
    <>
      <HeroLoading ready={ready} />
      <main id="hero" ref={hero}>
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
            {["bean", "bean", "bean", "ice", "ice", "spark"].map((kind, i) => (
              <i className={kind} key={i} aria-hidden="true" />
            ))}
          </div>
          <p className="description">
            Dibuat dari biji kopi Indonesia pilihan untuk pengalaman minum kopi
            terbaik setiap hari.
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
              The 1st Fore Coffee Store <em>That Embrace Sustainability</em>
            </h2>
            <p>
              Dibuat dari 450 kg plastik daur ulang, berlokasi di Kuningan City,
              Jakarta.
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
        <div className="progress" aria-hidden="true" />
        <div className="controls">
          <span>Scroll ke bawah ↓</span>
          <button type="button" className="pill solid">
            Putar otomatis
          </button>
        </div>
      </main>
    </>
  );
}
