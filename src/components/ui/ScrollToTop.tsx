"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Floating "back to top" button with a scroll-progress ring.
 * href="#" is handled by SmoothScroll (Lenis glide); without Lenis the browser scrolls to top natively.
 */
export default function ScrollToTop() {
    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
    const [visible, setVisible] = useState(false);

    useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 500));

    return (
        <AnimatePresence>
            {visible && (
                <motion.a
                    href="#"
                    aria-label="Back to top"
                    data-cursor
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[9991] w-12 h-12 rounded-full glass glass-hover flex items-center justify-center"
                    style={{ cursor: "none" }}
                >
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(99,102,241,0.2)" strokeWidth="2" />
                        <motion.circle
                            cx="24"
                            cy="24"
                            r="22"
                            fill="none"
                            stroke="#a78bfa"
                            strokeWidth="2"
                            strokeLinecap="round"
                            style={{ pathLength: progress }}
                        />
                    </svg>
                    <ArrowUp size={18} />
                </motion.a>
            )}
        </AnimatePresence>
    );
}
