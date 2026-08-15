"use client";

import { motion } from "framer-motion";
import {
    Database,
    Boxes,
    FolderGit2,
    Server,
    ShieldCheck,
    GitBranch,
    Terminal,
    Code2,
    MapPin,
    Mail,
    Phone,
} from "lucide-react";
import { personal, skills } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    database: Database,
    boxes: Boxes,
    folder: FolderGit2,
    server: Server,
    shield: ShieldCheck,
    "git-branch": GitBranch,
    terminal: Terminal,
    code: Code2,
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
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
                            Keeping{" "}
                            <span className="gradient-text">Production Systems</span>
                            <br />
                            Reliable & Available
                        </h2>
                        <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                            {personal.bio}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                            <div className="flex items-center gap-2">
                                <MapPin size={15} style={{ color: "var(--accent)" }} />
                                {personal.location}
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={15} style={{ color: "var(--accent)" }} />
                                {personal.email}
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={15} style={{ color: "var(--accent)" }} />
                                {personal.phone}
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
                        <div className="glass rounded-2xl overflow-hidden">
                            {skills.map((skill, i) => {
                                const Icon = iconMap[skill.icon] || Code2;
                                return (
                                    <motion.div
                                        key={skill.name}
                                        variants={itemVariants}
                                        className="flex items-center gap-4 px-5 py-4 glass-hover"
                                        style={{
                                            borderBottom: i === skills.length - 1 ? "none" : "1px solid var(--border)",
                                        }}
                                    >
                                        <div
                                            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                            style={{
                                                background: "rgba(99,102,241,0.12)",
                                                border: "1px solid rgba(99,102,241,0.25)",
                                            }}
                                        >
                                            <Icon size={16} style={{ color: "var(--accent-2)" }} />
                                        </div>
                                        <span className="text-sm font-medium">{skill.name}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
