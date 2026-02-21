export async function initGsap() {
  if (typeof window === "undefined") return null;
  try {
    const gsapModule = await import("gsap");
    const gsap = (gsapModule && (gsapModule as any).default) || gsapModule;
    const stModule = await import("gsap/dist/ScrollTrigger");
    const ScrollTrigger = (stModule && (stModule as any).ScrollTrigger) || (stModule && (stModule as any).default) || stModule;
    gsap.registerPlugin?.(ScrollTrigger);
    return gsap;
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn("Failed to load GSAP/ScrollTrigger", e);
    return null;
  }
}
