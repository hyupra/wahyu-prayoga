"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Send,
    Github,
    Linkedin,
    Twitter,
    Dribbble,
    CheckCircle,
    Mail,
    Globe,
} from "lucide-react";
import { personal, socials } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    dribbble: Dribbble,
    message: Mail,
    globe: Globe,
};

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1200));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-medium tracking-widest uppercase mb-4"
                    style={{ color: "var(--accent)" }}
                >
                    05 — Contact
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-heading mb-4"
                >
                    Let's <span className="gradient-text">Connect</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-lg mb-12"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Open to new opportunities in IT operations, database administration, and infrastructure — feel free to reach out.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    onSubmit={handleSubmit}
                                    className="flex flex-col gap-5"
                                >
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder=" "
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            required
                                        />
                                        <label htmlFor="name">Your Name</label>
                                    </div>
                                    <div className="input-group">
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder=" "
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            required
                                        />
                                        <label htmlFor="email">Email Address</label>
                                    </div>
                                    <div className="input-group">
                                        <textarea
                                            id="message"
                                            rows={5}
                                            placeholder=" "
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            required
                                        />
                                        <label htmlFor="message">Your Message</label>
                                    </div>
                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(99,102,241,0.45)" }}
                                        whileTap={{ scale: 0.97 }}
                                        className="flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white"
                                        style={{
                                            background: loading ? "rgba(99,102,241,0.5)" : "linear-gradient(135deg, #6366f1, #a78bfa)",
                                            cursor: "none",
                                        }}
                                    >
                                        {loading ? (
                                            <>
                                                <motion.span
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full inline-block"
                                                />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={16} /> Send Message
                                            </>
                                        )}
                                    </motion.button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    className="glass rounded-2xl p-10 flex flex-col items-center text-center gap-4"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.2, type: "spring" }}
                                    >
                                        <CheckCircle size={48} style={{ color: "#10b981" }} />
                                    </motion.div>
                                    <h3 className="text-xl font-semibold">Message Sent!</h3>
                                    <p style={{ color: "var(--text-secondary)" }}>
                                        Thanks for reaching out. I'll get back to you soon!
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Contact Info & Socials */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="flex flex-col justify-center gap-8"
                    >
                        <div>
                            <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>Email me at</p>
                            <a
                                href={`mailto:${personal.email}`}
                                className="text-lg font-semibold transition-colors hover:text-indigo-400"
                                style={{ cursor: "none" }}
                            >
                                {personal.email}
                            </a>
                        </div>

                        <div>
                            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Find me on</p>
                            <div className="flex gap-3 flex-wrap">
                                {socials.map((s, i) => {
                                    const Icon = iconMap[s.icon] || Github;
                                    return (
                                        <motion.a
                                            key={s.name}
                                            href={s.href}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.08 }}
                                            whileHover={{ scale: 1.05 }}
                                            className="w-12 h-12 rounded-xl glass glass-hover flex items-center justify-center"
                                            aria-label={s.name}
                                            style={{ cursor: "none" }}
                                        >
                                            <Icon size={18} />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
