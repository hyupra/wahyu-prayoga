"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/lib/data";

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 80%", "end 20%"],
    });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" className="py-32 px-6" ref={containerRef}>
            <div className="max-w-4xl mx-auto">
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--accent)" }}
                >
                    02 — Experience
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-heading mb-16"
                >
                    My <span className="gradient-text">Journey</span>
                </motion.h2>

                <div className="relative">
                    {/* Animated vertical line */}
                    <div
                        className="absolute left-5 top-0 bottom-0 w-px"
                        style={{ background: "rgba(255,255,255,0.18)" }}
                    />
                    <motion.div
                        className="absolute left-5 top-0 w-px origin-top"
                        style={{
                            height: lineHeight,
                            background: "linear-gradient(180deg, #6366f1, #a78bfa)",
                            boxShadow: "0 0 10px rgba(99,102,241,0.5)",
                        }}
                    />

                    {/* Timeline items */}
                    <div className="space-y-8 pl-14">
                        {experiences.map((exp, i) => (
                            <motion.div
                                key={`${exp.company}-${i}`}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="relative glass glass-hover rounded-2xl p-6"
                                style={{ cursor: "none" }}
                            >
                                {/* Icon dot on the line */}
                                <div
                                    className="absolute -left-[3.1rem] top-7 w-10 h-10 rounded-full flex items-center justify-center"
                                    style={{
                                        background: exp.type === "work"
                                            ? "linear-gradient(135deg, #6366f1, #a78bfa)"
                                            : "linear-gradient(135deg, #10b981, #059669)",
                                        boxShadow: exp.type === "work"
                                            ? "0 0 20px rgba(99,102,241,0.4)"
                                            : "0 0 20px rgba(16,185,129,0.4)",
                                    }}
                                >
                                    {exp.type === "work"
                                        ? <Briefcase size={16} className="text-white" />
                                        : <GraduationCap size={16} className="text-white" />
                                    }
                                </div>

                                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                                    <div>
                                        <h3 className="text-base font-semibold">{exp.role}</h3>
                                        <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>{exp.company}</p>
                                    </div>
                                    <span
                                        className="px-3 py-1 rounded-full text-xs"
                                        style={{
                                            background: "rgba(255,255,255,0.05)",
                                            color: "var(--text-secondary)",
                                            border: "1px solid var(--border)",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {exp.period}
                                    </span>
                                </div>
                                <ul className="space-y-2">
                                    {exp.bullets.map((bullet, bi) => (
                                        <li
                                            key={bi}
                                            className="text-sm leading-relaxed pl-4 relative"
                                            style={{ color: "var(--text-secondary)" }}
                                        >
                                            <span
                                                className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full"
                                                style={{ background: "var(--accent)" }}
                                            />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
