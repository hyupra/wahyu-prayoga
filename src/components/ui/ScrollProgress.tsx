"use client";

import { useScroll, useSpring, motion } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[2px] z-[9997] origin-left"
            style={{
                scaleX,
                background: "linear-gradient(90deg, #6366f1, #a78bfa, #f0abfc)",
                boxShadow: "0 0 8px rgba(99,102,241,0.8)",
            }}
        />
    );
}
