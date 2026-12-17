"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./news.module.css";

// Temporary editorial content and local photos until the news feed is available.
const articles = [
  {
    title: "Tiga Rasa Persik dalam Segelas Iced Triple Peach Americano",
    date: "15 Des 2026",
    category: "Menu",
    image: "/menu/Triple-Peach-Americano-New.jpg",
    body: "Apa yang pertama kali kamu rasakan saat menyesap kopi buah? Dalam Iced Triple Peach Americano, tiga jenis persik bertemu dengan espresso dan sentuhan aroma elderflower. Coba cicipi perlahan saat es mulai mencair dan perhatikan bagaimana rasa buah dan kopi bergantian muncul.",
  },
  {
    title: "Ketika Matcha Bertemu Espresso",
    date: "14 Des 2026",
    category: "Menu",
    image: "/menu/Dirty-Matchapresso-ID.jpg",
    body: "Hijau matcha dan cokelat espresso membentuk lapisan kontras pada Iced Dirty Matchapresso. Cicipi sebelum diaduk, lalu aduk perlahan. Apa bedanya saat kedua rasa itu sudah menyatu?",
  },
  {
    title: "Mengenal Manisnya Madu Manuka dalam Kopi",
    date: "9 Des 2026",
    category: "Cerita Kopi",
    image: "/menu/Manuka-Americano-New.jpg",
    body: "Dalam Iced Manuka Americano, madu memberi rasa manis pada kopi hitam dingin. Bandingkan dengan Americano tanpa madu dan perhatikan rasa yang tertinggal setelah tegukan pertama.",
  },
  {
    title: "Di Balik Meja Barista Fore",
    date: "5 Des 2026",
    category: "Cerita Kami",
    image: "/about.png",
    body: "Dari bunyi mesin penggiling hingga aroma espresso yang baru diseduh, ada banyak hal yang bisa diamati sambil menunggu pesanan. Kali ini kita mengikuti perjalanan biji kopi dari penggiling sampai ke cangkir di tanganmu.",
  },
];

export default function News() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<number | null>(null);
  const article = selected === null ? null : articles[selected];

  function open(index: number | null) {
    select(index);
    const panel = dialog.current!;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    panel.querySelector("button")?.focus();
  }

  return (
    <section
      className={styles.news}
      id="news"
      tabIndex={-1}
      aria-labelledby="news-title"
    >
      <div className={styles.heading} data-reveal="group">
        <h2 id="news-title">
          Fore<em>News</em>
        </h2>
        <button type="button" className="pill" onClick={() => open(null)}>
          Semua Berita
        </button>
      </div>
      <div className={styles.grid}>
        {articles.map((item, i) => (
          <article data-reveal="item" key={item.title} className={styles.item}>
            <div className={styles.photo}>
              <Image src={item.image} alt="" fill unoptimized />
            </div>
            <div>
              <span className={styles.meta}>
                Contoh · {i === 0 && item.category + " · "}
                {item.date}
              </span>
              <h3>
                <button type="button" onClick={() => open(i)}>
                  {item.title}
                </button>
              </h3>
              {i === 0 && (
                <span className={styles.read}>Baca selengkapnya →</span>
              )}
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent=""
        className={styles.dialog}
        aria-labelledby="reader-title"
      >
        <form method="dialog">
          <button type="submit" aria-label="Tutup berita">
            ×
          </button>
        </form>
        <span className={styles.meta}>
          Berita contoh{article && " · " + article.date}
        </span>
        <h3 id="reader-title">{article?.title ?? "Semua Berita"}</h3>
        {article ? (
          <>
            <div className={styles.photo}>
              <Image src={article.image} alt="" fill unoptimized />
            </div>
            <p>{article.body}</p>
            <button
              type="button"
              className={styles.read}
              onClick={() => open(null)}
            >
              ← Semua Berita
            </button>
          </>
        ) : (
          articles.map((item, i) => (
            <button
              type="button"
              className={styles.entry}
              key={item.title}
              onClick={() => open(i)}
            >
              <span className={styles.meta}>
                {item.category} · {item.date}
              </span>
              {item.title}
            </button>
          ))
        )}
      </dialog>
    </section>
  );
}
