"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const dotX = useMotionValue(0);
    const dotY = useMotionValue(0);
    const ringX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
    const ringY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
    const dotXRef = useRef(0);
    const dotYRef = useRef(0);

    const ringXRaw = useMotionValue(0);
    const ringYRaw = useMotionValue(0);
    const ringXSpring = useSpring(ringXRaw, { stiffness: 150, damping: 18 });
    const ringYSpring = useSpring(ringYRaw, { stiffness: 150, damping: 18 });

    const isHovering = useRef(false);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            dotX.set(e.clientX);
            dotY.set(e.clientY);
            ringXRaw.set(e.clientX);
            ringYRaw.set(e.clientY);
        };

        const onEnterInteractive = () => { isHovering.current = true; };
        const onLeaveInteractive = () => { isHovering.current = false; };

        window.addEventListener("mousemove", onMove);

        const interactives = document.querySelectorAll("a, button, [data-magnetic]");
        interactives.forEach((el) => {
            el.addEventListener("mouseenter", onEnterInteractive);
            el.addEventListener("mouseleave", onLeaveInteractive);
        });

        return () => {
            window.removeEventListener("mousemove", onMove);
            interactives.forEach((el) => {
                el.removeEventListener("mouseenter", onEnterInteractive);
                el.removeEventListener("mouseleave", onLeaveInteractive);
            });
        };
    }, [dotX, dotY, ringXRaw, ringYRaw]);

    return (
        <>
            {/* Dot */}
            <motion.div
                className="cursor-dot"
                style={{ x: dotX, y: dotY }}
            />
            {/* Ring */}
            <motion.div
                className="cursor-ring"
                style={{ x: ringXSpring, y: ringYSpring }}
            />
        </>
    );
}
