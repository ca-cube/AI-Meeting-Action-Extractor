"use client";

import React from "react";
import { motion } from "framer-motion";
import { GitBranch, GitMerge, MessageSquare, AlertCircle } from "lucide-react";

const nodes = [
    { id: 1, type: "meeting", label: "Kickoff Sync", x: 100, y: 150, date: "Oct 12" },
    { id: 2, type: "decision", label: "Rust Core Migration", x: 300, y: 100, status: "active", confidence: 0.98 },
    { id: 3, type: "decision", label: "Cloudflare Workers", x: 300, y: 200, status: "pending", confidence: 0.85 },
    { id: 4, type: "meeting", label: "Backend Review", x: 500, y: 150, date: "Oct 19" },
    { id: 5, type: "decision", label: "Edge DB Choice", x: 700, y: 150, status: "unresolved", confidence: 0.65 },
];

const connections = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
];

export default function DecisionGraph({ onNodeClick }: { onNodeClick?: (node: any) => void }) {
    return (
        <div className="relative w-full h-[500px] bg-[#0a0a0a] rounded-3xl border border-[#1a1a1a] overflow-hidden">
            <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl font-bold font-lexend">Temporal Decision Graph</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Decision Lifecycle Simulation</p>
            </div>

            <div className="absolute top-6 right-6 z-10 flex gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                    <span className="text-xs text-slate-400">Meeting Node</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span className="text-xs text-slate-400">Decision Asset</span>
                </div>
            </div>

            <svg className="w-full h-full">
                {connections.map((conn, i) => {
                    const from = nodes.find(n => n.id === conn.from)!;
                    const to = nodes.find(n => n.id === conn.to)!;
                    return (
                        <motion.line
                            key={i}
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke="rgba(99, 102, 241, 0.2)"
                            strokeWidth="2"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                        />
                    );
                })}
            </svg>

            {nodes.map((node) => (
                <motion.div
                    key={node.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 12, delay: node.id * 0.1 }}
                    style={{ left: node.x, top: node.y }}
                    onClick={() => node.type === "decision" && onNodeClick?.({ intent: node.label, owner: "Sarah Chen", status: node.status, confidence: (node.confidence! * 100).toFixed(1) + "%" })}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                >
                    <div className={`
            p-4 rounded-2xl glass border-2 transition-all duration-300
            ${node.type === "meeting" ? "border-indigo-500/20" : "border-purple-500/30"}
            group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]
          `}>
                        {node.type === "meeting" ? (
                            <MessageSquare size={20} className="text-indigo-400 mb-2" />
                        ) : (
                            <GitBranch size={20} className={`mb-2 ${node.status === "active" ? "text-emerald-400" : node.status === "pending" ? "text-amber-400" : "text-red-400"}`} />
                        )}
                        <h4 className="text-xs font-bold whitespace-nowrap">{node.label}</h4>
                        {node.type === "meeting" ? (
                            <p className="text-[10px] text-slate-500 mt-1">{node.date}</p>
                        ) : (
                            <div className="flex items-center gap-1 mt-1">
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden w-8">
                                    <div className="h-full bg-purple-500" style={{ width: `${(node.confidence || 0) * 100}%` }}></div>
                                </div>
                                <span className="text-[8px] text-slate-500">{(node.confidence! * 100).toFixed(0)}%</span>
                            </div>
                        )}
                    </div>
                </motion.div>
            ))}

            {/* Analytics Overlay */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="glass p-4 border-indigo-500/20 max-w-[200px]">
                    <div className="flex items-center gap-2 text-indigo-400 mb-1">
                        <AlertCircle size={14} />
                        <span className="text-[10px] font-bold uppercase">Propagation Alert</span>
                    </div>
                    <p className="text-[11px] text-slate-300">
                        Node #5 (Edge DB Choice) is stagnating. Expected resolution was Oct 22.
                    </p>
                </div>

                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Graph Density</p>
                        <p className="text-xl font-bold font-lexend">0.84</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase font-bold">Structural Moat</p>
                        <p className="text-xl font-bold font-lexend text-indigo-400">92%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
