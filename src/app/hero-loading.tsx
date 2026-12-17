import Image from "next/image";
import { preload } from "react-dom";
import { useEffect, useState } from "react";

const fonts = [
  ["bricolage-grotesque-latin-800-normal", '800 1em "Bricolage Grotesque"'],
  ["instrument-serif-latin-400-italic", 'italic 1em "Instrument Serif"'],
  ["plus-jakarta-sans-latin-400-normal", '400 1em "Plus Jakarta Sans"'],
  ["plus-jakarta-sans-latin-700-normal", '700 1em "Plus Jakarta Sans"'],
];
const decorations = ["coffee-bean", "ice-cube", "spark-lime"].map(
  (name) => `/assets/svg/${name}.svg`,
);

export function useHeroReady() {
  const [ready, setReady] = useState(false);
  const slowAssetLimit = 6000;

  for (const [name] of fonts) {
    preload(`/assets/fonts/${name}.woff2`, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  }
  for (const url of decorations) preload(url, { as: "image" });

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => setReady(true), slowAssetLimit);
    const images = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        ".hero-loader img, #hero .product img",
      ),
    );
    for (const url of decorations) {
      const image = new window.Image();
      image.src = url;
      images.push(image);
    }

    Promise.allSettled([
      ...images.map(async (image) => image.decode()),
      ...fonts.map(async ([, face]) => document.fonts.load(face)),
    ]).then(() => {
      if (!active) return;
      window.clearTimeout(timeout);
      setReady(true);
    });

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, []);

  return ready;
}

export function HeroLoading({ ready }: { ready: boolean }) {
  return (
    <div className="hero-loader" role="status" aria-hidden={ready}>
      <Image
        src="/logo-fore.png"
        alt="Memuat Fore Coffee"
        width={266}
        height={91}
        preload
        unoptimized
      />
    </div>
  );
}
