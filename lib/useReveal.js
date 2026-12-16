import { useEffect, useRef } from "react";

// Rende visibili gli elementi quando entrano nello schermo, scrollando.
export default function useReveal() {
  const contenitore = useRef(null);

  useEffect(() => {
    const radice = contenitore.current;
    if (!radice) return;

    const elementi = radice.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elementi.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const osservatore = new IntersectionObserver(
      (voci) => {
        voci.forEach((voce) => {
          if (voce.isIntersecting) {
            voce.target.classList.add("is-visible");
            osservatore.unobserve(voce.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    elementi.forEach((el) => osservatore.observe(el));
    return () => osservatore.disconnect();
  }, []);

  return contenitore;
}
