"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./testimonials.module.css";

const testimonials = [
  {
    name: "Albert Kurniawan",
    logo: "/assets/collaborator.png",
    partner: "blu by BCA Digital",
    quote:
      "Integrasi Ekosistem Digital Fore x blu memudahkan Genz & Millenials membeli kopi lewat pembayaran digital untuk menemani kegiatan sehari-hari sambil menikmati berbagai promo yang tersedia! Terbukti, transaksi selalu tinggi karena Fore selalu di hati! ❤️",
  },
  {
    name: "Samanda Tondang",
    logo: "/assets/collaborator-2.png",
    partner: "SOS Children’s Villages",
    quote:
      "Kami sangat mengapresiasi inisiatif dari Fore Coffee untuk berkolaborasi bersama dalam kampanye ini. Semoga kolaborasi kami dengan Fore Coffee bisa menginspirasi banyak pihak terutama dalam melakukan kampanye kebaikan.",
  },
  {
    name: "Devi Alfilovita",
    logo: "/assets/collaborator-3.png",
    partner: "GrabFood",
    lang: "en",
    quote:
      "Fore Coffee is one of the best merchants that I ever handled as a key account manager. we had a great journey to create some collaborations such as Exclusive Seasonal Menu, Percaya Projex, etc. The team was really helpful, organized, and had a fast response to coordinate everything.",
  },
];

export default function Testimonials() {
  const [first, setFirst] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = testimonials.length;

  return (
    <section
      className={styles.section}
      id="testimoni"
      aria-labelledby="testimonial-title"
      aria-roledescription="karosel"
    >
      <div className={styles.title} data-reveal="group">
        <Image
          className={styles.matcha}
          src="/menu/matcha-ice-1.png"
          alt=""
          width={147}
          height={207}
          unoptimized
        />
        <Image
          className={styles.citrus}
          src="/menu/Sunny-Citrus-Jasmine.png"
          alt=""
          width={184}
          height={242}
          unoptimized
        />
        <h2 id="testimonial-title">Testimoni</h2>
        <p>Kolaborasi Sukses Kami</p>
      </div>
      <div data-reveal="item">
        <div
          className={styles.cards}
          key={first}
          onTouchStart={({ touches }) => {
            touch.current =
              touches.length === 1
                ? { x: touches[0].clientX, y: touches[0].clientY }
                : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!touch.current) return;
            const dx = changedTouches[0].clientX - touch.current.x;
            const dy = changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
              setFirst((first + (dx < 0 ? 1 : -1) + count) % count);
          }}
        >
          {testimonials.map((_, offset) => {
            const item = testimonials[(first + offset) % count];
            return (
              <figure key={item.name}>
                <blockquote lang={item.lang}>{item.quote}</blockquote>
                <figcaption>
                  <Image
                    src={item.logo}
                    alt={item.partner}
                    width={56}
                    height={56}
                    unoptimized
                  />
                  {item.name}
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className={styles.dots} role="group" aria-label="Pilih testimoni">
          {testimonials.map(({ name }, index) => (
            <button
              type="button"
              key={name}
              aria-label={`Testimoni ${name}`}
              aria-pressed={first === index}
              onClick={() => setFirst(index)}
            />
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {testimonials[first].name}, {first + 1} dari {count}
        </span>
      </div>
    </section>
  );
}
