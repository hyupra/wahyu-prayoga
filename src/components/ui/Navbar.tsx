"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { personal } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import { introDelay } from "@/lib/intro";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("");
    const d = introDelay();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Highlight the link of the section currently in view
    useEffect(() => {
        const els = navLinks
            .map((l) => document.querySelector(l.href))
            .filter((el): el is Element => !!el);
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((en) => {
                    if (en.isIntersecting) setActive("#" + en.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        els.forEach((el) => io.observe(el));
        const onTop = () => {
            if (window.scrollY < 200) setActive("");
        };
        window.addEventListener("scroll", onTop, { passive: true });
        return () => {
            io.disconnect();
            window.removeEventListener("scroll", onTop);
        };
    }, []);

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: d + 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 z-[9990] flex items-center justify-between px-6 md:px-10 py-4"
                style={{
                    background: scrolled
                        ? "var(--nav-bg)"
                        : "transparent",
                    borderBottom: scrolled ? "1px solid var(--nav-border)" : "none",
                    backdropFilter: scrolled ? "blur(20px)" : "none",
                    transition: "background 0.4s, border 0.4s, backdrop-filter 0.4s",
                }}
            >
                {/* Logo */}
                <a href="#" className="text-xl font-bold tracking-tight" style={{ cursor: "none" }}>
                    <span className="gradient-text nav-logo">WP</span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: d + 0.2 + i * 0.08 }}
                            className="nav-link text-sm font-medium transition-colors relative group"
                            data-active={active === link.href}
                            style={{ cursor: "none" }}
                        >
                            {link.label}
                            <span
                                className={`absolute -bottom-0.5 left-0 h-px transition-all duration-300 ${active === link.href ? "w-full" : "w-0 group-hover:w-full"}`}
                                style={{ background: "linear-gradient(90deg, #6366f1, #a78bfa)" }}
                            />
                        </motion.a>
                    ))}
                    <motion.a
                        href={personal.resumeUrl}
                        download
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: d + 0.2 + navLinks.length * 0.08 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium glass glass-hover"
                        style={{ cursor: "none" }}
                    >
                        <Download size={14} />
                        Download CV
                    </motion.a>
                    <ThemeToggle />
                </nav>

                {/* Mobile Menu Button */}
                <div className="flex md:hidden items-center gap-3">
                    <ThemeToggle />
                    <button
                        onClick={() => setMenuOpen((v) => !v)}
                        className="w-10 h-10 flex items-center justify-center rounded-full glass"
                        aria-label="Toggle menu"
                        style={{ cursor: "none" }}
                    >
                        {menuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </motion.header >

            {/* Mobile Menu */}
            <AnimatePresence>
                {
                    menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "100%" }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="fixed inset-y-0 right-0 w-72 z-[9989] flex flex-col justify-center px-10 gap-8"
                            style={{
                                background: "var(--nav-menu-bg)",
                                borderLeft: "1px solid var(--nav-border)",
                                backdropFilter: "blur(30px)",
                            }}
                        >
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-2xl font-semibold"
                                    style={{ color: "var(--text-primary)", cursor: "none" }}
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                href={personal.resumeUrl}
                                download
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: navLinks.length * 0.08 }}
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center gap-2 text-2xl font-semibold"
                                style={{ color: "var(--nav-accent)", cursor: "none" }}
                            >
                                <Download size={20} />
                                Download CV
                            </motion.a>
                        </motion.div>
                    )
                }
            </AnimatePresence >
        </>
    );
}
