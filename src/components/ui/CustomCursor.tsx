"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const dotX = useMotionValue(0);
    const dotY = useMotionValue(0);
    const ringXRaw = useMotionValue(0);
    const ringYRaw = useMotionValue(0);
    const ringX = useSpring(ringXRaw, { stiffness: 150, damping: 18 });
    const ringY = useSpring(ringYRaw, { stiffness: 150, damping: 18 });
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            dotX.set(e.clientX);
            dotY.set(e.clientY);
            ringXRaw.set(e.clientX);
            ringYRaw.set(e.clientY);
        };

        // Event delegation: also works for elements that mount later (cards, filters, ...)
        const onOver = (e: MouseEvent) => {
            const hit = (e.target as Element | null)?.closest?.(
                "a, button, input, textarea, select, [data-magnetic], [data-cursor]"
            );
            ringRef.current?.classList.toggle("is-hover", !!hit);
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseover", onOver);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseover", onOver);
        };
    }, [dotX, dotY, ringXRaw, ringYRaw]);

    return (
        <>
            {/* Dot */}
            <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
            {/* Ring */}
            <motion.div ref={ringRef} className="cursor-ring" style={{ x: ringX, y: ringY }} />
        </>
    );
}
