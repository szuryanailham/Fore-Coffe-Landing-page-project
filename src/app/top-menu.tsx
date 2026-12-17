"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import styles from "./top-menu.module.css";

const drinks = [
  {
    name: "Iced Manuka Americano",
    price: 29000,
    description:
      "Americano dengan madu Manuka yang pas untuk jadi energy booster.",
    image: "/menu/Manuka-Americano-New.jpg",
  },
  {
    name: "Iced Dirty Matchapresso",
    price: 31000,
    description:
      "Kombinasi matcha dan espresso yang bold, satukan dua dunia untuk bangkitkan semangatmu!",
    image: "/menu/Dirty-Matchapresso-ID.jpg",
  },
  {
    name: "Iced Aceh Gayo",
    price: 24000,
    description:
      "Kopi aromatik dengan taste notes coklat, butterscotch, dan rempah.",
    image: "/menu/ICED%20COD.jpg",
  },
  {
    name: "Hot Americano",
    price: 23000,
    description:
      "Espresso shot yang dicampur dengan segelas air menghadirkan karakter, aroma, dan rasa yang ideal.",
    image: "/menu/Hot%20Manuka%20Americano.jpg",
  },
  {
    name: "Iced Triple Peach Americano",
    price: 29000,
    description:
      "Peach coffee perpaduan rasa kopi, tiga jenis buah peach dan aroma elderflower yang menciptakan sensasi kopi yang segar dan harmonis.",
    image: "/menu/Triple-Peach-Americano-New.jpg",
  },
  {
    name: "Iced Malty Latte",
    price: 27000,
    description:
      "Sang legenda Traditional Latte berpadu dengan manisnya karamel, menambah pengalaman rasa creamy dan nutty, yang berkesan di hati.",
    image: "/menu/Malty%20Latte%20(1).jpg",
  },
];

function rupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export default function TopMenu({ ready }: { ready: boolean }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!ready) return;
    const track = list.current!;

    const media = gsap.matchMedia();
    gsap.registerPlugin(ScrollTrigger);

    // Measure after the hero has added its pinned scroll distance.
    const frame = requestAnimationFrame(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = Array.from(track.children) as HTMLElement[];
        const menu = track.parentElement!;
        const count = cards.length;
        const wrap = gsap.utils.wrap(-count / 2, count / 2);
        const phase = { offset: 0 };
        let progress = 0;
        let step = 0;
        let arc = 0.21;
        track.dataset.linked = "true";

        // Arrange the original cards around an arc, wrapping behind the edges.
        function draw() {
          cards.forEach((card, index) => {
            const delta = wrap(index - progress - phase.offset);
            const angle = delta * arc;
            const radius = step / arc;
            card.style.zIndex = String(Math.round(100 - Math.abs(delta) * 30));
            const scale = 1 - Math.min(1, Math.abs(delta)) * 0.09;
            card.style.transform = `translate3d(${radius * Math.sin(angle)}px, ${radius * (1 - Math.cos(angle))}px, 0) rotate(${angle}rad) scale(${scale})`;
            card.style.opacity = String(
              gsap.utils.clamp(0, 1, 3 - Math.abs(delta)),
            );
          });
        }

        function measure() {
          arc = track.clientWidth <= 700 ? 0.15 : 0.21;
          step = Math.max(cards[0].offsetWidth + 26, track.clientWidth / 3.6);
          const space = Math.ceil(
            (window.innerHeight - track.offsetHeight) / 2,
          );
          menu.style.setProperty("--pin-space", `${space + 2}px`);
          draw();
        }
        measure();

        // One full turn releases the page so users can reach the subtotal.
        function update(self: ScrollTrigger) {
          progress = self.progress * count;
          draw();
        }
        ScrollTrigger.create({
          trigger: track,
          onRefreshInit: measure,
          pin: true,
          start: "center center",
          end: () => "+=" + step * count,
          onUpdate: update,
          onRefresh: update,
        });

        // Drag or use the keyboard independently of the vertical scroll position.
        let drag: { x: number; offset: number } | undefined;
        function center(index: number) {
          gsap.to(phase, {
            offset: phase.offset + wrap(index - progress - phase.offset),
            duration: 0.4,
            ease: "power2.out",
            overwrite: true,
            onUpdate: draw,
          });
        }
        function start(event: PointerEvent) {
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            (event.target as Element).closest("button")
          )
            return;
          gsap.killTweensOf(phase);
          drag = { x: event.clientX, offset: phase.offset };
          track.setPointerCapture(event.pointerId);
        }
        function move(event: PointerEvent) {
          if (!drag || !event.isPrimary) return;
          phase.offset = drag.offset + (drag.x - event.clientX) / step;
          draw();
        }
        function finish() {
          if (!drag) return;
          drag = undefined;
          center(Math.round(progress + phase.offset));
        }
        function keys(event: KeyboardEvent) {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const next =
            Math.round(progress + phase.offset) +
            (event.key === "ArrowRight" ? 1 : -1);
          center(next);
          if (event.target !== track) {
            cards[gsap.utils.wrap(0, count, next)]
              .querySelector("button")
              ?.focus({ preventScroll: true });
          }
        }
        function focusCard(event: FocusEvent) {
          const target = event.target as HTMLElement;
          if (!target.matches(":focus-visible")) return;
          const card = target.closest("li");
          if (card) center(cards.indexOf(card));
        }
        const events = new AbortController();
        const options = { signal: events.signal };
        track.addEventListener("pointerdown", start, options);
        track.addEventListener("pointermove", move, options);
        track.addEventListener("lostpointercapture", finish, options);
        track.addEventListener("keydown", keys, options);
        track.addEventListener("focusin", focusCard, options);
        return () => {
          events.abort();
          gsap.killTweensOf(phase);
          cards.forEach((card) => {
            card.style.removeProperty("transform");
            card.style.removeProperty("opacity");
            card.style.removeProperty("z-index");
          });
          menu.style.removeProperty("--pin-space");
          delete track.dataset.linked;
        };
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, [ready]);

  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const count = Object.values(quantities).reduce(
    (sum, quantity) => sum + quantity,
    0,
  );
  const total = drinks.reduce(
    (sum, drink) => sum + drink.price * (quantities[drink.name] ?? 0),
    0,
  );

  function adjust(name: string, delta: number) {
    setQuantities((current) => ({
      ...current,
      [name]: Math.max(0, (current[name] ?? 0) + delta),
    }));
  }
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className={styles.menu}
      tabIndex={-1}
    >
      <div className={styles.heading} data-reveal="group">
        <h2 id="menu-heading">
          Yang paling <em>dicari.</em>
        </h2>
        <a href="https://fore.coffee/menu/" className="pill">
          Lihat Semua Menu
        </a>
      </div>

      <ul
        ref={list}
        id="menu-list"
        data-reveal="cards"
        className={styles.list}
        aria-label="Pilihan minuman Fore Coffee"
        tabIndex={0}
      >
        {drinks.map(({ name, price, description, image }) => (
          <li key={name}>
            <div className={styles.photo}>
              <Image
                src={image}
                width={500}
                height={500}
                alt=""
                draggable={false}
                unoptimized
              />
            </div>
            <h3>{name}</h3>
            <p>{description}</p>
            <strong>{rupiah(price)}</strong>
            <div className={styles.order}>
              {quantities[name] > 0 && (
                <>
                  <button
                    type="button"
                    aria-label={`Kurangi ${name}`}
                    onClick={() => adjust(name, -1)}
                  >
                    −
                  </button>
                  <output aria-label={`Jumlah ${name}`}>
                    {quantities[name]}
                  </output>
                </>
              )}
              <button
                type="button"
                aria-label={`Tambah ke Pesanan — ${name}`}
                onClick={() => adjust(name, 1)}
              >
                {quantities[name] ? "+" : "Tambah ke Pesanan"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div role="status" className={styles.summary}>
        {count > 0 && (
          <>
            <span>{count} minuman</span>
            <strong>Subtotal {rupiah(total)}</strong>
          </>
        )}
      </div>
    </section>
  );
}
