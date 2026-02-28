"use client";

import React from "react";
import { motion } from "framer-motion";

const owners = [
    { name: "Sarah Chen", reliability: 0.94, completed: 42, lagged: 2 },
    { name: "Marc Rivera", reliability: 0.81, completed: 28, lagged: 6 },
    { name: "Alex K.", reliability: 0.98, completed: 55, lagged: 0 },
    { name: "Jay Singh", reliability: 0.65, completed: 14, lagged: 9 },
    { name: "Lena Park", reliability: 0.88, completed: 31, lagged: 4 },
];

export default function AccountabilityHeatmap() {
    return (
        <div className="p-8 rounded-3xl border border-[#1a1a1a] bg-[#0f0f0f] space-y-8">
            <div>
                <h3 className="text-xl font-bold font-lexend">Accountability Heatmap</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Bayesian Reliability Estimator</p>
            </div>

            <div className="space-y-6">
                {owners.map((owner, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex justify-between items-end">
                            <div>
                                <span className="text-sm font-bold">{owner.name}</span>
                                <span className="text-[10px] text-slate-500 ml-2 uppercase tracking-tighter">P(Completion|Context)</span>
                            </div>
                            <span className={`text-sm font-mono font-bold ${owner.reliability > 0.9 ? "text-emerald-400" : owner.reliability > 0.8 ? "text-indigo-400" : "text-amber-400"}`}>
                                {(owner.reliability * 100).toFixed(1)}%
                            </span>
                        </div>

                        <div className="relative h-3 w-full bg-white/5 rounded-full overflow-hidden">
                            {/* Background grid for heatmap feel */}
                            <div className="absolute inset-0 flex justify-between px-1">
                                {[...Array(10)].map((_, j) => (
                                    <div key={j} className="h-full w-[1px] bg-white/10"></div>
                                ))}
                            </div>

                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${owner.reliability * 100}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className={`h-full rounded-full ${owner.reliability > 0.9 ? "bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]" :
                                    owner.reliability > 0.8 ? "bg-gradient-to-r from-indigo-500 to-purple-500 shadow-[0_0_15px_rgba(99,102,241,0.3)]" :
                                        "bg-gradient-to-r from-amber-500 to-orange-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                                    }`}
                            />
                        </div>

                        <div className="flex gap-4 text-[10px] text-slate-500 font-medium">
                            <span>Completed: {owner.completed}</span>
                            <span>Lag Distribution: {owner.lagged}d median</span>
                            <span className="ml-auto text-indigo-400 hover:underline cursor-pointer">View Load Stress</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-6 border-t border-[#1a1a1a]">
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                    <p className="text-xs text-amber-200">
                        <strong>System Insight:</strong> Jay Singh exhibits &quot;Ownership Decay&quot; in cross-team dependencies.
                        <span className="underline ml-1 cursor-pointer">Simulate intervention?</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
