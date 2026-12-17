import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function setupPageScroll(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      // Smooth wheel input, leaving touch gestures and modal scrolling native.
      const lenis = new Lenis({ autoRaf: true, lerp: 0.15 });
      lenis.on("scroll", () => ScrollTrigger.update());

      // Yield to native jumps (Home, End, browser history) during wheel easing.
      function syncPosition() {
        if (
          lenis.isScrolling === "smooth" &&
          Math.abs(window.scrollY - lenis.animatedScroll) > 1
        ) {
          lenis.reset();
        }
      }
      window.addEventListener("scroll", syncPosition, { passive: true });

      function navigate(event: MouseEvent) {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.shiftKey
        )
          return;
        const link = (event.target as Element).closest<HTMLAnchorElement>(
          'a[href^="#"]',
        );
        if (!link?.hash) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        lenis.scrollTo(target, {
          duration: 1.15,
          easing: (t) => 1 - (1 - t) ** 3,
          onComplete: () => target.focus({ preventScroll: true }),
        });
      }
      root.addEventListener("click", navigate);

      // Scrubbing reverses the reveal only as the group leaves the lower edge.
      for (const group of root.querySelectorAll<HTMLElement>("[data-reveal]")) {
        const mode = group.dataset.reveal;
        const phone = mode === "phone";
        const cards = mode === "cards";
        gsap.from(mode === "group" ? group.children : group, {
          scrollTrigger: {
            trigger: group,
            start: "clamp(top 98%)",
            end: "clamp(top 68%)",
            scrub: 0.25,
          },
          opacity: 0,
          ...(cards ? {} : { y: phone ? 56 : 30 }),
          ...(phone ? { scale: 0.94, rotation: -3 } : {}),
          stagger: mode === "group" ? 0.1 : 0,
          duration: 1,
          ease: "power1.out",
        });
      }

      // Order quantities and responsive content can move later triggers.
      const observer = new ResizeObserver(() => {
        ScrollTrigger.refresh();
        lenis.resize();
      });
      observer.observe(root);
      return () => {
        observer.disconnect();
        root.removeEventListener("click", navigate);
        window.removeEventListener("scroll", syncPosition);
        lenis.destroy();
      };
    },
    root,
  );
  return () => media.revert();
}
