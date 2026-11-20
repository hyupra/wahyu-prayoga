"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INTRO_KEY, INTRO_MS, introSeen } from "@/lib/intro";

export default function LoadingScreen() {
    const [visible, setVisible] = useState(() => !introSeen());

    useEffect(() => {
        const timer = setTimeout(() => {
            try {
                sessionStorage.setItem(INTRO_KEY, "1");
            } catch {
                /* ignore */
            }
            setVisible(false);
        }, INTRO_MS);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
                    style={{ background: "#0a0a0f" }}
                >
                    {/* Animated logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="relative mb-8"
                    >
                        {/* Outer glow ring */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: "conic-gradient(from 0deg, transparent 70%, #6366f1, #a78bfa, transparent)",
                                padding: "2px",
                            }}
                        />
                        <div
                            className="relative w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold"
                            style={{
                                background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                                boxShadow: "0 0 40px rgba(99,102,241,0.5)",
                            }}
                        >
                            <span className="gradient-text" style={{ color: "#fff", backgroundImage: "none", WebkitTextFillColor: "#fff" }}>WP</span>
                        </div>
                    </motion.div>

                    {/* Loading bar */}
                    <div className="w-48 h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <motion.div
                            className="h-full rounded-full"
                            style={{ background: "linear-gradient(90deg, #6366f1, #a78bfa)" }}
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: INTRO_MS / 1000 - 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                        />
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="mt-4 text-sm tracking-widest uppercase"
                        style={{ color: "#8b8ba7" }}
                    >
                        Loading...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
