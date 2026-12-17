import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function animateHero(hero: HTMLElement, stopVideo: () => void) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  // Animate separate layers so scrolling can start during the reveal.
  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out", opacity: 0 } })
        .from("header", { y: -12, duration: 1 }, 0.15)
        .from("h1", { y: 32, duration: 1.45 }, 0.22)
        .from(".product img", { y: 54, scale: 0.96, duration: 1.65 }, 0.4)
        .from(".decorations", { duration: 1.15, ease: "sine.inOut" }, 0.65)
        .from(
          ".description span, .controls",
          { y: 14, duration: 1.05, stagger: 0.12 },
          0.85,
        );
    },
    hero,
  );

  media.add(
    {
      wide: "(min-width: 701px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      narrow:
        "(max-width: 700px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)",
    },
    ({ conditions }) => {
      const small = conditions?.narrow;
      hero.classList.add("animated");
      const button = hero.querySelector<HTMLButtonElement>(".controls button")!;
      const cup = hero.querySelector<HTMLElement>(".product")!;
      const video = hero.querySelector<HTMLElement>(".video")!;

      const tl = gsap.timeline({
        defaults: { duration: 1, ease: "power2.inOut" },
        scrollTrigger: {
          trigger: hero,
          pin: true,
          scrub: 0.8,
          start: "top top",
          end: "+=420%",
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
        onUpdate() {
          if (
            (this.time() < 0.8 || this.time() > 3.5) &&
            video.querySelector("iframe")
          )
            stopVideo();
        },
      });
      tl.to(
        ".controls span, .description, .spark",
        { autoAlpha: 0, duration: 0.35 },
        0,
      )
        .to(
          "h1 span",
          { x: (i) => (i ? 1 : -1) * hero.clientWidth, opacity: 0 },
          0,
        )
        .to(hero, { backgroundColor: "#0b3a2a" }, 0)
        .to("header", { color: "#f6f3ec" }, 0)
        .to(".brand img", { filter: "brightness(0) invert(1)" }, 0)
        .to(
          ".product",
          {
            x: () => (small ? 0 : -hero.clientWidth * 0.33),
            // Keep the cup below the caption even on portrait tablets.
            y: () =>
              small
                ? hero.clientHeight * 0.4
                : hero.clientHeight * 0.92 -
                  cup.offsetTop -
                  cup.offsetHeight / 2,
            rotation: 12,
            scale: small ? 0.6 : 0.73,
            autoAlpha: small ? 0 : 1,
            duration: 1.4,
          },
          0,
        )
        .to(
          ".bean, .ice",
          {
            xPercent: (i) => [-330, -230, 220, -230, 270][i],
            rotation: "+=220",
            autoAlpha: 0,
            duration: 1.4,
          },
          0,
        )
        .fromTo(
          ".competition",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.7 },
          0.8,
        )
        .from(".competition .caption", { y: 60, duration: 0.7 }, 0.8)
        .from(".video", { y: 80, scale: 0.92, duration: 0.8 }, 0.8)
        .to(".competition", { autoAlpha: 0, y: -60, duration: 0.7 }, 2.8)
        .to(hero, { backgroundColor: "#f1e3d0" }, 2.8)
        .to("header", { color: "#006142" }, 2.8)
        .to(".brand img", { filter: "brightness(1) invert(0)" }, 2.8)
        .to(
          ".product",
          { y: () => hero.clientHeight * 0.7, rotation: 28, autoAlpha: 0 },
          2.8,
        )
        .fromTo(
          ".sustainability",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.7 },
          3.4,
        )
        .from(".sustainability .caption", { y: 60, duration: 0.7 }, 3.5)
        .from(".store", { y: 90, scale: 0.9, rotation: -4 }, 3.4)
        .from(
          ".chips span",
          { scale: 0, stagger: 0.12, duration: 0.35, ease: "back.out(2)" },
          4,
        )
        .to({}, { duration: 0.8 }, 4.4);

      let auto: gsap.core.Timeline | undefined;
      function stop() {
        auto?.kill();
        auto = undefined;
        button.textContent = "Putar otomatis";
      }
      function toggle() {
        if (auto) return stop();
        const trigger = tl.scrollTrigger!;
        const pos = { y: window.scrollY };
        const move = () => window.scrollTo(0, pos.y);
        button.textContent = "Hentikan";
        auto = gsap
          .timeline({ onComplete: stop })
          .to(pos, {
            y: trigger.end,
            duration: 12 * (1 - trigger.progress),
            ease: "none",
            onUpdate: move,
          })
          .to(
            pos,
            { y: trigger.start, duration: 6, ease: "none", onUpdate: move },
            "+=1",
          );
      }
      const interrupt = (event: Event) => {
        if (event.target !== button) stop();
      };
      button.addEventListener("click", toggle);
      window.addEventListener("wheel", stop, { passive: true });
      window.addEventListener("pointerdown", interrupt);
      window.addEventListener("keydown", interrupt);
      return () => {
        stop();
        button.removeEventListener("click", toggle);
        window.removeEventListener("wheel", stop);
        window.removeEventListener("pointerdown", interrupt);
        window.removeEventListener("keydown", interrupt);
        hero.classList.remove("animated");
      };
    },
    hero,
  );
  return () => media.revert();
}
