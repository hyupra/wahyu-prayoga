"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "@/lib/data";

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Achievements() {
    return (
        <section id="achievements" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--accent)" }}
                >
                    04 — Achievements
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-heading mb-12"
                >
                    Recognition & <span className="gradient-text">Milestones</span>
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                    {achievements.map((a) => (
                        <motion.div
                            key={a.title}
                            variants={itemVariants}
                            whileHover={{ scale: 1.03 }}
                            className="glass glass-hover rounded-2xl p-6 flex flex-col gap-3"
                            style={{ cursor: "none" }}
                        >
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{
                                    background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                                    boxShadow: "0 0 20px rgba(99,102,241,0.4)",
                                }}
                            >
                                <Trophy size={16} className="text-white" />
                            </div>
                            <h3 className="text-sm font-semibold leading-snug">{a.title}</h3>
                            <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-secondary)" }}>
                                <span>{a.org}</span>
                                <span
                                    className="px-2 py-0.5 rounded-full"
                                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)" }}
                                >
                                    {a.year}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
