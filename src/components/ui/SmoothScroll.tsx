"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Smooth scrolling (Lenis). Skipped entirely when the visitor prefers reduced motion.
 * Also routes in-page anchor links (#about, #contact, ...) through Lenis so they glide too.
 */
export default function SmoothScroll() {
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (reduce.matches) return;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        let rafId = requestAnimationFrame(function raf(time: number) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        });

        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
            const hash = anchor?.getAttribute("href");
            if (!hash) return;

            if (hash === "#") {
                e.preventDefault();
                lenis.scrollTo(0);
                return;
            }

            let target: HTMLElement | null = null;
            try {
                target = document.querySelector<HTMLElement>(hash);
            } catch {
                return;
            }
            if (!target) return;

            e.preventDefault();
            lenis.scrollTo(target);
            history.pushState(null, "", hash);
        };
        document.addEventListener("click", onClick);

        return () => {
            document.removeEventListener("click", onClick);
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return null;
}
