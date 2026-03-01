"use client";

import { motion } from "framer-motion";
import { personal, skills } from "@/lib/data";

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function About() {
    return (
        <section id="about" className="relative py-32 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Section label */}
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-sm font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--accent)" }}
                >
                    01 — About
                </motion.p>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Left: Bio */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="section-heading mb-6">
                            Passionate about{" "}
                            <span className="gradient-text">Crafting</span>
                            <br />
                            Digital Experiences
                        </h2>
                        <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                            {personal.bio}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                            <div className="flex items-center gap-2">
                                <span style={{ color: "var(--accent)" }}>📍</span>
                                {personal.location}
                            </div>
                            <div className="flex items-center gap-2">
                                <span style={{ color: "var(--accent)" }}>✉️</span>
                                {personal.email}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Skills Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                    >
                        <h3 className="text-lg font-semibold mb-6" style={{ color: "var(--text-secondary)" }}>
                            Tech Stack & Skills
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            {skills.map((skill) => (
                                <motion.div
                                    key={skill.name}
                                    variants={itemVariants}
                                    className="glass glass-hover rounded-xl p-4"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-xl">{skill.icon}</span>
                                        <span className="text-sm font-medium">{skill.name}</span>
                                    </div>
                                    {/* Skill bar */}
                                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{ background: "linear-gradient(90deg, #6366f1, #a78bfa)" }}
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                                        />
                                    </div>
                                    <div className="flex justify-end mt-1">
                                        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{skill.level}%</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
