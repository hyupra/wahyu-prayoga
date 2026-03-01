"use client";

import { motion } from "framer-motion";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative py-10 px-6">
            {/* Animated gradient top border */}
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full max-w-4xl"
                style={{
                    background: "linear-gradient(90deg, transparent, #6366f1, #a78bfa, #f0abfc, transparent)",
                    boxShadow: "0 0 20px rgba(99,102,241,0.5)",
                    opacity: 0.6,
                }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm"
                style={{ color: "var(--text-secondary)" }}>
                <p>
                    © {year}{" "}
                    <span className="gradient-text font-semibold">Wahyu Prayoga</span>
                    . All rights reserved.
                </p>
            </div>
        </footer>
    );
}
