/* Apparizione progressiva allo scroll.
   Incollare in fondo a styles/globals.css */

[data-reveal] {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  [data-reveal] {
    opacity: 0;
    transform: translateY(28px);
    transition:
      opacity 620ms ease-out,
      transform 620ms cubic-bezier(0.22, 0.61, 0.36, 1);
    will-change: opacity, transform;
  }

  [data-reveal].is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* le card in griglia entrano una dopo l'altra */
  [data-reveal].is-visible:nth-child(2) { transition-delay: 70ms; }
  [data-reveal].is-visible:nth-child(3) { transition-delay: 140ms; }
  [data-reveal].is-visible:nth-child(4) { transition-delay: 210ms; }
}
