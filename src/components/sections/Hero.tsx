"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, ExternalLink } from "lucide-react";
import { personal } from "@/lib/data";
import { introDelay } from "@/lib/intro";
import FailoverDiagram from "@/components/ui/FailoverDiagram";

export default function Hero() {
    const d = introDelay();
    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-28"
        >
            {/* Background radial gradient blobs */}
            <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden
            >
                <div
                    className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
                    style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
                />
                <div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-15"
                    style={{ background: "radial-gradient(circle, #a78bfa, transparent)" }}
                />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-10"
                    style={{ background: "radial-gradient(circle, #4f46e5, transparent)" }}
                />
            </div>

            {/* Grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
                aria-hidden
            />

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: d + 0.1, duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-sm"
                    style={{
                        background: "rgba(99,102,241,0.12)",
                        border: "1px solid rgba(99,102,241,0.3)",
                        color: "#a78bfa",
                    }}
                >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
                    {personal.availability}
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: d + 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="section-heading mb-4"
                >
                    Hi, I'm{" "}
                    <span className="gradient-text">{personal.name.split(" ")[0]}</span>
                    <br />
                    <span style={{ color: "var(--text-secondary)", fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 500 }}>
                        <TypeAnimation
                            sequence={[
                                ...personal.taglines.flatMap((t) => [t, 2500]),
                            ]}
                            wrapper="span"
                            speed={60}
                            deletionSpeed={80}
                            repeat={Infinity}
                        />
                    </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: d + 0.4, duration: 0.7 }}
                    className="max-w-2xl mx-auto text-lg leading-relaxed mb-10"
                    style={{ color: "var(--text-secondary)" }}
                >
                    {personal.bio.split(".")[0]}.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: d + 0.6, duration: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <motion.a
                        href="#experience"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99,102,241,0.5)" }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white"
                        style={{
                            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                            cursor: "none",
                        }}
                    >
                        View Experience
                        <ExternalLink size={16} />
                    </motion.a>

                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold glass glass-hover"
                        style={{ cursor: "none" }}
                    >
                        Let's Connect
                    </motion.a>
                </motion.div>

                <FailoverDiagram />
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: d + 0.9, duration: 0.6 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                style={{ color: "var(--text-secondary)" }}
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ArrowDown size={16} />
                </motion.div>
            </motion.div>
        </section>
    );
}
