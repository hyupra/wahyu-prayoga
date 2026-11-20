"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Zap } from "lucide-react";
import { introDelay } from "@/lib/intro";

type Phase = "healthy" | "failing" | "promoting" | "failover";

const GREEN = "#4ade80";
const RED = "#f87171";
const AMBER = "#fbbf24";
const LINE_IDLE = "rgba(139,139,167,0.35)";
const LINE_LIVE = "#818cf8";

const STATE: Record<
    Phase,
    { dc: [string, string]; drc: [string, string]; note: string; traffic: "dc" | "drc" | null }
> = {
    healthy: {
        dc: ["ONLINE", GREEN],
        drc: ["SYNCHRONIZED", GREEN],
        note: "DC is primary; DRC stays synchronized through Always On AG.",
        traffic: "dc",
    },
    failing: {
        dc: ["OFFLINE", RED],
        drc: ["SYNCHRONIZED", GREEN],
        note: "DC is down and application traffic is interrupted.",
        traffic: null,
    },
    promoting: {
        dc: ["OFFLINE", RED],
        drc: ["PROMOTING…", AMBER],
        note: "Promoting the DRC replica to primary.",
        traffic: null,
    },
    failover: {
        dc: ["OFFLINE", RED],
        drc: ["PRIMARY", GREEN],
        note: "DRC is now primary and traffic is restored.",
        traffic: "drc",
    },
};

function Box({ x, y, title, status, color }: { x: number; y: number; title: string; status: string; color: string }) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={140}
                height={44}
                rx={10}
                style={{ fill: "rgba(255,255,255,0.04)", stroke: color, strokeOpacity: 0.7, strokeWidth: 1.2, transition: "stroke 0.4s" }}
            />
            <text x={x + 14} y={y + 19} fontSize={11} fontWeight={600} style={{ fill: "var(--text-primary)" }}>
                {title}
            </text>
            <text x={x + 14} y={y + 34} fontSize={9} letterSpacing="0.08em" style={{ fill: color, transition: "fill 0.4s" }}>
                {status}
            </text>
            <circle
                cx={x + 124}
                cy={y + 22}
                r={4}
                className={color === GREEN ? "animate-pulse" : ""}
                style={{ fill: color, transition: "fill 0.4s" }}
            />
        </g>
    );
}

function Packet({ path, offset = 0 }: { path: string; offset?: number }) {
    return (
        <circle r={3} fill={LINE_LIVE}>
            <animateMotion dur="1.6s" begin={`${-offset}s`} repeatCount="indefinite">
                <mpath href={`#${path}`} />
            </animateMotion>
        </circle>
    );
}

export default function FailoverDiagram() {
    const d = introDelay();
    const reduce = useReducedMotion();
    const [phase, setPhase] = useState<Phase>("healthy");
    const timers = useRef<number[]>([]);

    useEffect(() => {
        const list = timers.current;
        return () => list.forEach((id) => window.clearTimeout(id));
    }, []);

    const run = () => {
        timers.current.splice(0).forEach((id) => window.clearTimeout(id));
        if (phase === "healthy") {
            setPhase("failing");
            timers.current.push(window.setTimeout(() => setPhase("promoting"), 1100));
            timers.current.push(window.setTimeout(() => setPhase("failover"), 2400));
        } else if (phase === "failover") {
            setPhase("healthy");
        }
    };

    const s = STATE[phase];
    const busy = phase === "failing" || phase === "promoting";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.8, duration: 0.7 }}
            className="glass rounded-2xl mt-14 mx-auto w-full max-w-md px-4 pt-3 pb-4"
        >
            <svg
                viewBox="0 0 480 150"
                className="w-full h-auto"
                role="img"
                aria-label="Applications connect to the primary database; the DR replica stays synchronized with Always On Availability Group"
            >
                {/* traffic lines */}
                <path
                    id="fo-app-dc"
                    d="M110 75 C 200 75, 220 32, 300 32"
                    fill="none"
                    strokeWidth={1.5}
                    strokeDasharray={s.traffic === "dc" ? undefined : "4 5"}
                    style={{ stroke: s.traffic === "dc" ? LINE_LIVE : LINE_IDLE, transition: "stroke 0.4s" }}
                />
                <path
                    id="fo-app-drc"
                    d="M110 75 C 200 75, 220 118, 300 118"
                    fill="none"
                    strokeWidth={1.5}
                    strokeDasharray={s.traffic === "drc" ? undefined : "4 5"}
                    style={{ stroke: s.traffic === "drc" ? LINE_LIVE : LINE_IDLE, transition: "stroke 0.4s" }}
                />
                {/* AG sync line */}
                <path
                    id="fo-sync"
                    d="M370 54 L370 96"
                    fill="none"
                    strokeWidth={1.5}
                    strokeDasharray="3 4"
                    style={{ stroke: phase === "healthy" ? GREEN : LINE_IDLE, transition: "stroke 0.4s" }}
                />
                <text x={382} y={79} fontSize={9} style={{ fill: "var(--text-secondary)" }}>
                    Always On AG
                </text>

                {/* moving data packets (skipped for reduced motion) */}
                {!reduce && s.traffic === "dc" && (
                    <>
                        <Packet path="fo-app-dc" />
                        <Packet path="fo-app-dc" offset={0.8} />
                    </>
                )}
                {!reduce && s.traffic === "drc" && (
                    <>
                        <Packet path="fo-app-drc" />
                        <Packet path="fo-app-drc" offset={0.8} />
                    </>
                )}
                {!reduce && phase === "healthy" && <Packet path="fo-sync" />}

                {/* nodes */}
                <g>
                    <rect
                        x={20}
                        y={55}
                        width={90}
                        height={40}
                        rx={10}
                        style={{ fill: "rgba(99,102,241,0.12)", stroke: "rgba(99,102,241,0.6)", strokeWidth: 1.2 }}
                    />
                    <text x={65} y={79} fontSize={11} fontWeight={600} textAnchor="middle" style={{ fill: "var(--text-primary)" }}>
                        Applications
                    </text>
                </g>
                <Box x={300} y={10} title="DC · Primary DB" status={s.dc[0]} color={s.dc[1]} />
                <Box x={300} y={96} title="DRC · Replica" status={s.drc[0]} color={s.drc[1]} />
            </svg>

            <p className="text-xs mt-1 mb-3 min-h-[1rem]" style={{ color: "var(--text-secondary)" }} aria-live="polite">
                {s.note}
            </p>

            <button
                type="button"
                onClick={run}
                disabled={busy}
                data-cursor
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium glass glass-hover disabled:opacity-60"
                style={{ cursor: "none" }}
            >
                {phase === "healthy" && (
                    <>
                        <Zap size={14} /> Simulate failover
                    </>
                )}
                {busy && "Failing over…"}
                {phase === "failover" && (
                    <>
                        <RotateCcw size={14} /> Fail back
                    </>
                )}
            </button>
        </motion.div>
    );
}
