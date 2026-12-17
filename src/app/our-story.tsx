"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./our-story.module.css";

const steps = [
  ["Petani", "Biji kopi diambil langsung dari petani pilihan."],
  ["Sangrai", "Saat disangrai, biji kopi mulai mengeluarkan aroma khasnya."],
  ["Barista", "Barista menggiling biji kopi dan menyeduhnya untukmu."],
  ["Kamu", "Kini giliranmu menikmati kopi, seteguk demi seteguk."],
];

export default function OurStory() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      tabIndex={-1}
      id="our-story"
      aria-labelledby="story-title"
      className={styles.story}
    >
      <div className={styles.layout}>
        <div className={styles.copy} data-reveal="group">
          <span>Cerita Kami · Sejak 2018</span>
          <h2 id="story-title">
            Dari kata <em>“forest”.</em>
          </h2>
          <p>
            Kami ingin tumbuh cepat, kuat, tinggi, dan menciptakan kehidupan di
            sekitar. Fore Coffee hadir untuk meningkatkan kualitas kopi dalam
            komunitas kita.
          </p>
          <a
            className="pill"
            href="https://fore.coffee/about-us/"
            aria-label="Selengkapnya tentang Fore Coffee"
          >
            Selengkapnya
          </a>
        </div>
        <div data-reveal="group">
          <div className={styles.photo}>
            <Image
              src="/about.png"
              alt="Barista meracik minuman di balik meja gerai Fore Coffee"
              width={768}
              height={735}
              unoptimized
            />
          </div>
        </div>
        <div className={styles.journey} data-reveal="group">
          <div
            className={styles.steps}
            role="group"
            aria-label="Perjalanan kopi"
          >
            {steps.map(([name], index) => (
              <button
                key={name}
                type="button"
                aria-controls="coffee-step"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {name}
              </button>
            ))}
          </div>
          <p id="coffee-step" aria-live="polite">
            <span key={selected}>{steps[selected][1]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
