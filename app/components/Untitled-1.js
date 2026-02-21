// Lines 47-59: Central sphere responds to scroll
gsap.to(centralRef.current, {
  scale: 2,                    // Grows 2x
  rotate: "+=180",            // Rotates 180°
  y: 18,                      // Moves 18px down
  autoAlpha: 0,               // Fades out
  opacity: 0.7,               // Fades slightly
  ease: "none",
  scrollTrigger: {
    trigger: containerRef.current,
    start: "top top",
    end: "bottom top",
    scrub: 2,                 // Smooth, premium feel with 2s catch-up
  },
});