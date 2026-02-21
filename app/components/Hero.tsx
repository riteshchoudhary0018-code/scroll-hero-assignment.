"use client";

import { useEffect, useRef } from "react";
import { initGsap } from "../../lib/gsap";

export default function Hero() {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const centralRef = useRef<HTMLDivElement | null>(null);
	const ring1Ref = useRef<HTMLDivElement | null>(null);
	const ring2Ref = useRef<HTMLDivElement | null>(null);
	const ring3Ref = useRef<HTMLDivElement | null>(null);
	const headlineRef = useRef<HTMLHeadingElement | null>(null);
	const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
	const statCardRefs = useRef<Array<HTMLDivElement | null>>([]);
	const statsRef = useRef<Array<HTMLDivElement | null>>([]);

	useEffect(() => {
		let revertCtx: (() => void) | null = null;

		(async () => {
			const gsap = await initGsap();
			if (!gsap) return;

			const prefersReduced = typeof window !== "undefined" &&
				window.matchMedia &&
				window.matchMedia("(prefers-reduced-motion: reduce)").matches;

			const ctx = gsap.context(() => {
				// Premium staggered intro: letters then metric cards
				const headlineText = "W E L C O M E I T Z F I Z Z";
				// Ensure refs array is fresh
				letterRefs.current = letterRefs.current.slice(0, headlineText.length);

				if (!prefersReduced) {
					const intro = gsap.timeline({ defaults: { duration: 0.7, ease: "expo.out" } });
					intro.from(letterRefs.current, { autoAlpha: 0, y: 18, stagger: 0.08 });
					intro.from(statCardRefs.current, { autoAlpha: 0, y: 18, stagger: 0.12, duration: 0.85, ease: "back.out(1.2)" }, "-=.15");
				} else {
					// Respect reduced motion: make elements visible immediately
					if (letterRefs.current.length) gsap.set(letterRefs.current, { autoAlpha: 1, y: 0 });
					if (statCardRefs.current.length) gsap.set(statCardRefs.current, { autoAlpha: 1, y: 0 });
				}

				// REQUIREMENT 3: Scroll-Driven Sphere Animation
				// Links sphere directly to scroll progress with smooth scrub: 2
				if (centralRef.current && containerRef.current) {
					if (prefersReduced) {
						// Reduced motion: static position
						gsap.set(centralRef.current, { scale: 1, rotation: 0 });
					} else {
						// FIRST: Fast initial rotation on page load
						const loadTimeline = gsap.timeline();
						loadTimeline.to(centralRef.current, {
							rotation: "+=720",   // Spin 2 full rotations fast on load
							duration: 2,         // Complete in 2 seconds
							ease: "back.out(1.2)" // Fast then ease out
						});

						// THEN: Scroll-driven sphere animation (Requirement 3)
						// As user scrolls: scale up 50% and rotate 180°
						gsap.to(centralRef.current, {
							rotation: "+=180",   // Rotate 180° as you scroll down
							scale: 1.5,          // Scale up by 50% (from 1 to 1.5)
							opacity: 0.9,        // Make visible
							duration: 10,        // This will be overridden by scrub
							ease: "none",        // No easing - direct scroll mapping (animation locked to scroll position)
							scrollTrigger: {
								trigger: containerRef.current,
								start: "top center",
								end: "bottom center",
								scrub: 2           // 2-second smooth catch-up = premium liquid feel
							}
						});
					}
				}

				// Decorative rings: animate only via scroll (no continuous rotation)
				if (!prefersReduced) {
					// Set subtle initial rotations
					if (ring1Ref.current) gsap.set(ring1Ref.current, { rotation: 8, scale: 1 });
					if (ring2Ref.current) gsap.set(ring2Ref.current, { rotation: -6, scale: 1 });
					if (ring3Ref.current) gsap.set(ring3Ref.current, { rotation: 4, scale: 1 });

					const rings = [ring1Ref.current, ring2Ref.current, ring3Ref.current].filter(Boolean) as HTMLElement[];
					if (rings.length && containerRef.current) {
						const tl = gsap.timeline({
							scrollTrigger: {
								trigger: containerRef.current,
								start: "top top",
								end: "+=150%",
								scrub: 2,
							},
						});

						tl.to(ring1Ref.current, { rotation: "+=80", scale: 1.08, ease: "sine.out" }, 0)
							.to(ring2Ref.current, { rotation: "-=100", scale: 1.06, ease: "sine.out" }, 0)
							.to(ring3Ref.current, { rotation: "+=120", scale: 1.05, ease: "sine.out" }, 0);
					}
				} else {
					if (ring1Ref.current) gsap.set(ring1Ref.current, { rotation: 10, scale: 1 });
					if (ring2Ref.current) gsap.set(ring2Ref.current, { rotation: -8, scale: 1 });
					if (ring3Ref.current) gsap.set(ring3Ref.current, { rotation: 6, scale: 1 });
				}

				// Central float removed so the sphere only moves with scroll
				if (prefersReduced && centralRef.current) {
					gsap.set(centralRef.current, { y: -16 });
				}
			}, containerRef);

			revertCtx = () => ctx.revert();
		})();

		return () => {
			if (revertCtx) revertCtx();
		};
	}, []);

	return (
		<div ref={containerRef} className="w-full bg-gradient-to-b from-white to-zinc-50">
			{/* Hero Section - Fixed Height, Sticky */}
			<section aria-label="Hero" className="hero-section sticky top-0 z-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-10">
				<h1 ref={headlineRef} className="z-10 w-full text-center text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight">
					{Array.from("W E L C O M E I T Z F I Z Z").map((ch, i) => (
						<span
							key={`ch-${i}`}
							ref={(el) => {
								if (el) letterRefs.current[i] = el;
							}}
							className="inline-block mx-1 text-center"
							style={{
								backgroundImage: "linear-gradient(135deg, rgb(79, 70, 229), rgb(217, 70, 239), rgb(244, 63, 94))",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text",
								color: "rgb(79, 70, 229)"
							}}
						>
							{ch === " " ? "\u00A0" : ch}
						</span>
					))}
				</h1>

				<div className="z-10 mt-12 flex w-full max-w-4xl justify-center gap-6 text-center">
					{[{ label: "Users", value: "1.2M" }, { label: "Projects", value: "8.4K" }, { label: "Uptime", value: "99.99%" }].map((s, i) => (
						<div
							key={s.label}
							ref={(el) => {
								if (el) statCardRefs.current[i] = el;
							}}
							className="flex w-1/3 flex-col items-center gap-2 rounded-xl bg-white/6 backdrop-blur-sm border border-white/6 p-4"
						>
							<div 
								ref={(el) => {
									if (el) statsRef.current[i] = el;
								}} 
								className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50"
							>
								{s.value}
							</div>
							<div className="text-sm uppercase tracking-wide text-zinc-500">{s.label}</div>
						</div>
					))}
				</div>

				<div className="z-10 mt-8 flex items-center gap-4">
					<a className="rounded-full bg-indigo-600 px-6 py-3 text-white shadow-lg hover:scale-105 transition-transform" href="#" aria-label="Explore">
						Explore
					</a>
					<a className="rounded-full border border-white/10 px-5 py-3 text-sm text-zinc-700 hover:bg-white/5 transition-colors" href="#" aria-label="Learn more">
						Learn more
					</a>
				</div>

				{/* layered rings + central visual element */}
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<div ref={ring1Ref} className="absolute rounded-full opacity-30 blur-3xl w-96 h-96 bg-indigo-400 transform scale-100" style={{ willChange: "transform" }} />
					<div ref={ring2Ref} className="absolute rounded-full opacity-20 blur-2xl w-72 h-72 bg-fuchsia-400 transform" style={{ willChange: "transform" }} />
					<div ref={ring3Ref} className="absolute rounded-full opacity-10 blur-xl w-56 h-56 bg-rose-400 transform" style={{ willChange: "transform" }} />

					<div ref={centralRef} className="central-sphere relative h-56 w-56 rounded-full bg-gradient-to-br from-black via-yellow-400 to-yellow-300 shadow-2xl ring-4 ring-white/10 overflow-hidden" style={{ willChange: "transform" }} aria-hidden>
						<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-yellow-200/40 via-transparent to-transparent opacity-50" />
					</div>
				</div>
			</section>

			{/* Scroll Spacer - Creates scrollable content below hero - Make big enough to scroll! */}
			<div className="w-full" style={{ height: '600vh', background: 'linear-gradient(to bottom, #f4f4f4, #e0e0e0, #ffffff)' }} />
		</div>
	);
}

