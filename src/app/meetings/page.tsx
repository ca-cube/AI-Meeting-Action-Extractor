"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FileAudio,
    Cpu,
    BrainCircuit,
    CheckCircle2,
    Loader2,
    Terminal,
    ChevronLeft
} from "lucide-react";
import Link from "next/link";

export default function MeetingSimulation() {
    const [step, setStep] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);

    const steps = [
        { title: "Audio Ingestion", icon: <FileAudio className="text-blue-400" /> },
        { title: "Whisper ASR", icon: <Cpu className="text-purple-400" /> },
        { title: "Decision Extraction", icon: <BrainCircuit className="text-indigo-400" /> },
        { title: "Graph Propagation", icon: <CheckCircle2 className="text-emerald-400" /> },
    ];

    const addLog = (msg: string) => {
        setLogs(prev => [...prev.slice(-8), `> ${msg}`]);
    };

    const runSimulation = () => {
        setStep(1);
        addLog("Ingesting audio stream: backend_sync_02.wav");

        setTimeout(() => {
            setStep(2);
            addLog("Whisper initialized. Processing 12 mins of audio...");
            addLog("Speakers detected: Sarah (S1), Alex (S2), Marc (S3)");
        }, 2000);

        setTimeout(() => {
            setStep(3);
            addLog("Ontology-based tagging active. Identifying semantic pivots...");
            addLog("Decision detected: 'Shift to Rust for core engine' (Confidence: 0.98)");
            addLog("Owner assigned: Sarah Chen");
        }, 4500);

        setTimeout(() => {
            setStep(4);
            addLog("Linking to Node #12 (Cloudflare Migration). Dependency found.");
            addLog("Updating Temporal Knowledge Graph. Probability updated.");
            addLog("Syncing with Jira: PROJECT-442 created.");
        }, 7000);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white p-10 font-lexend">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
                <ChevronLeft size={20} />
                Back to Dashboard
            </Link>

            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-5xl font-bold gradient-text">Intelligence Core</h1>
                    <p className="text-slate-400 max-w-xl mx-auto">
                        Experience the transformation of raw speech into structured organizational assets through our hybrid modeling layer.
                    </p>
                    <button
                        onClick={runSimulation}
                        disabled={step > 0}
                        className="mt-4 px-10 py-4 rounded-full bg-white text-black font-bold hover:bg-slate-200 transition-all disabled:opacity-50"
                    >
                        {step === 0 ? "Start Ingestion Simulation" : "Simulation Running..."}
                    </button>
                </div>

                {/* Pipeline Visualization */}
                <div className="relative">
                    <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/5 -translate-y-1/2"></div>
                    <div className="grid grid-cols-4 gap-4 relative z-10">
                        {steps.map((s, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <motion.div
                                    animate={{
                                        scale: step === i + 1 ? 1.2 : 1,
                                        backgroundColor: step > i ? "rgba(99, 102, 241, 0.2)" : "rgba(255, 255, 255, 0.05)",
                                        borderColor: step > i ? "rgba(99, 102, 241, 0.5)" : "rgba(255, 255, 255, 0.1)"
                                    } as any}
                                    className="w-20 h-20 rounded-2xl border-2 flex items-center justify-center mb-4 transition-colors"
                                >
                                    {step === i + 1 ? (
                                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
                                            {s.icon}
                                        </motion.div>
                                    ) : s.icon}
                                </motion.div>
                                <span className={`text-xs font-bold uppercase tracking-widest ${step > i ? "text-white" : "text-slate-600"}`}>
                                    {s.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Terminal / Logs Overlay */}
                <div className="glass bg-black/40 border-white/5 rounded-3xl p-8 font-mono overflow-hidden h-[300px] flex flex-col">
                    <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                        <Terminal size={16} className="text-slate-500" />
                        <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Decision Protocol Logs</span>
                    </div>
                    <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
                        <AnimatePresence>
                            {logs.map((log, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`${log.includes("Decision") ? "text-indigo-400 font-bold" : "text-slate-400"} text-sm`}
                                >
                                    {log}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {step > 0 && step < 4 && (
                            <div className="flex items-center gap-2 text-indigo-500 text-sm animate-pulse">
                                <Loader2 size={14} className="animate-spin" />
                                Processing...
                            </div>
                        )}
                    </div>
                </div>

                {/* Formal Decision Object Mock */}
                {step === 4 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 rounded-3xl bg-indigo-500/10 border border-indigo-500/20"
                    >
                        <h3 className="text-xl font-bold mb-4">Extracted Decision Object (D)</h3>
                        <div className="grid grid-cols-2 gap-6 text-sm">
                            <div className="space-y-1">
                                <p className="text-slate-500 uppercase text-[10px] font-bold">Intent</p>
                                <p className="text-slate-200">Shift Infrastructure to Rust for Core Engine</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-slate-500 uppercase text-[10px] font-bold">Owner</p>
                                <p className="text-slate-200">Sarah Chen (Accountability Prob: 0.94)</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-slate-500 uppercase text-[10px] font-bold">Dependency</p>
                                <p className="text-slate-200">Node #12: Cloudflare Migration</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-slate-500 uppercase text-[10px] font-bold">Confidence</p>
                                <p className="text-indigo-400 font-bold">0.982 (High Precision)</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
