"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects, type ProjectCategory } from "@/lib/data";

const categories: ProjectCategory[] = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

    const filtered =
        activeFilter === "All"
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    return (
        <section id="projects" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--accent)" }}
                >
                    03 — Projects
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-heading mb-12"
                >
                    Selected <span className="gradient-text">Work</span>
                </motion.h2>

                {/* Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex gap-3 mb-12 flex-wrap"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors"
                            style={{
                                background: activeFilter === cat ? "linear-gradient(135deg, #6366f1, #a78bfa)" : "var(--bg-card)",
                                color: activeFilter === cat ? "#fff" : "var(--text-secondary)",
                                border: `1px solid ${activeFilter === cat ? "transparent" : "var(--border)"}`,
                                cursor: "none",
                            }}
                        >
                            {cat}
                            {activeFilter === cat && (
                                <motion.span
                                    layoutId="filter-pill"
                                    className="absolute inset-0 rounded-full -z-10"
                                    style={{ background: "linear-gradient(135deg, #6366f1, #a78bfa)" }}
                                />
                            )}
                        </button>
                    ))}
                </motion.div>

                {/* Project Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    layout
                >
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project) => (
                            <motion.article
                                key={project.id}
                                variants={cardVariants}
                                layout
                                exit={{ opacity: 0, scale: 0.9 }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className="glass glass-hover rounded-2xl overflow-hidden group hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.5)]"
                                style={{ cursor: "none" }}
                            >
                                {/* Card Top — Cover Image or Gradient Banner */}
                                <div
                                    className={`h-40 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                                >
                                    {"cover" in project && project.cover ? (
                                        <Image
                                            src={project.cover}
                                            alt={`${project.title} preview`}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover object-top opacity-90 transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <motion.span
                                                className="text-5xl font-black opacity-20 text-white"
                                                animate={{ scale: [1, 1.05, 1] }}
                                                transition={{ duration: 4, repeat: Infinity }}
                                            >
                                                {project.title[0]}
                                            </motion.span>
                                        </div>
                                    )}
                                    {/* Category badge */}
                                    <span
                                        className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                                        style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }}
                                    >
                                        {project.category}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                                    <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2 py-0.5 rounded-md text-xs"
                                                style={{
                                                    background: "rgba(99,102,241,0.12)",
                                                    color: "#a78bfa",
                                                    border: "1px solid rgba(99,102,241,0.2)",
                                                }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3">
                                        {"caseStudy" in project && project.caseStudy ? (
                                            <a
                                                href={project.caseStudy}
                                                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                                                style={{
                                                    background: "rgba(99,102,241,0.12)",
                                                    color: "#a78bfa",
                                                    cursor: "none",
                                                }}
                                            >
                                                <ExternalLink size={12} /> Case Study
                                            </a>
                                        ) : (
                                            <>
                                                <a
                                                    href={project.live}
                                                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                                                    style={{
                                                        background: "rgba(99,102,241,0.12)",
                                                        color: "#a78bfa",
                                                        cursor: "none",
                                                    }}
                                                >
                                                    <ExternalLink size={12} /> Live
                                                </a>
                                                <a
                                                    href={project.github}
                                                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                                                    style={{
                                                        background: "var(--bg-card)",
                                                        color: "var(--text-secondary)",
                                                        border: "1px solid var(--border)",
                                                        cursor: "none",
                                                    }}
                                                >
                                                    <Github size={12} /> GitHub
                                                </a>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
