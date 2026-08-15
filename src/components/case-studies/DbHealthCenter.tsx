"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Gauge,
    Database,
    History,
    AlertTriangle,
    Plug,
    Settings,
    Search,
    Users,
    Container,
} from "lucide-react";
import { dbHealthCenter } from "@/lib/data";
import Footer from "@/components/sections/Footer";
import ThemeToggle from "@/components/ui/ThemeToggle";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), { ssr: false });

const iconMap: Record<string, React.ElementType> = {
    gauge: Gauge,
    database: Database,
    history: History,
    alert: AlertTriangle,
    plug: Plug,
    settings: Settings,
    search: Search,
    users: Users,
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function DbHealthCenterCaseStudy() {
    return (
        <>
            <CustomCursor />

            {/* Top bar */}
            <header
                className="fixed top-0 left-0 right-0 z-[9990] flex items-center justify-between px-6 md:px-10 py-4"
                style={{
                    background: "rgba(10,10,15,0.85)",
                    borderBottom: "1px solid var(--border)",
                    backdropFilter: "blur(20px)",
                }}
            >
                <a
                    href="/#projects"
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: "var(--text-secondary)", cursor: "none" }}
                >
                    <ArrowLeft size={16} />
                    Back to Portfolio
                </a>
                <ThemeToggle />
            </header>

            <main className="relative pt-32 pb-24 px-6">
                {/* Background glow */}
                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[160px] opacity-15"
                        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
                    />
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm"
                            style={{
                                background: "rgba(99,102,241,0.12)",
                                border: "1px solid rgba(99,102,241,0.3)",
                                color: "#a78bfa",
                            }}
                        >
                            Internal Enterprise Tool — Lembaga Penjamin Simpanan (LPS)
                        </span>

                        <h1 className="section-heading mb-3">
                            {dbHealthCenter.title.split(" ")[0]}{" "}
                            <span className="gradient-text">
                                {dbHealthCenter.title.split(" ").slice(1).join(" ")}
                            </span>
                        </h1>
                        <p className="text-lg mb-6" style={{ color: "var(--accent-2)" }}>
                            {dbHealthCenter.tagline}
                        </p>
                        <p className="max-w-3xl text-base leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
                            {dbHealthCenter.description}
                        </p>

                        {/* Tech pills */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {dbHealthCenter.tech.map((t) => (
                                <span
                                    key={t}
                                    className="px-3 py-1 rounded-full text-xs font-medium"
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

                        {/* Deployment note */}
                        <div className="glass rounded-2xl p-5 flex items-start gap-4 max-w-3xl">
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{
                                    background: "rgba(99,102,241,0.12)",
                                    border: "1px solid rgba(99,102,241,0.25)",
                                }}
                            >
                                <Container size={18} style={{ color: "var(--accent-2)" }} />
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold mb-1">Deployment</h3>
                                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                    {dbHealthCenter.deployment}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Screenshots */}
                    <div className="mt-20">
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-sm font-medium tracking-widest uppercase mb-4"
                            style={{ color: "var(--accent)" }}
                        >
                            Screens
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="section-heading mb-4"
                        >
                            Inside the <span className="gradient-text">Dashboard</span>
                        </motion.h2>
                        <p className="max-w-2xl text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
                            Internal hostnames and IP addresses are redacted for security — everything else is the real production UI.
                        </p>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
                        >
                            {dbHealthCenter.screenshots.map((s) => (
                                <motion.div
                                    key={s.src}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.03 }}
                                    className="glass rounded-2xl overflow-hidden"
                                    style={{ cursor: "none" }}
                                >
                                    <div className="relative w-full aspect-[16/11]">
                                        <Image
                                            src={s.src}
                                            alt={s.alt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover object-top"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Features */}
                    <div className="mt-20">
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-sm font-medium tracking-widest uppercase mb-4"
                            style={{ color: "var(--accent)" }}
                        >
                            Features
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="section-heading mb-12"
                        >
                            What It <span className="gradient-text">Does</span>
                        </motion.h2>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                        >
                            {dbHealthCenter.features.map((f) => {
                                const Icon = iconMap[f.icon] || Gauge;
                                return (
                                    <motion.div
                                        key={f.title}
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
                                            <Icon size={16} className="text-white" />
                                        </div>
                                        <h3 className="text-sm font-semibold">{f.title}</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                            {f.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mt-24 glass rounded-2xl p-10 text-center"
                    >
                        <h3 className="text-xl font-semibold mb-2">Want the technical walkthrough?</h3>
                        <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
                            Happy to go deeper on the architecture, the Always On AG monitoring logic, or the Docker Swarm deployment.
                        </p>
                        <a
                            href="/#contact"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white"
                            style={{
                                background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                                cursor: "none",
                            }}
                        >
                            Get In Touch
                        </a>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </>
    );
}
