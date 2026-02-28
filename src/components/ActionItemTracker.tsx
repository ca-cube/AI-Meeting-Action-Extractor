"use client";

import React from "react";
import { CheckCircle2, Circle, Clock, User } from "lucide-react";

const actions = [
    { id: 1, text: "Benchmarking Rust vs Go for core logic", owner: "Sarah Chen", decisionId: "D-102", status: "completed", deadline: "Yesterday" },
    { id: 2, text: "Identify edge DB candidates with multi-region support", owner: "Marc Rivera", decisionId: "D-105", status: "in-progress", deadline: "Today" },
    { id: 3, text: "Rate limit policy documentation update", owner: "Alex K.", decisionId: "D-103", status: "pending", deadline: "Tomorrow" },
    { id: 4, text: "Draft market expansion budget for Q3", owner: "Marc Rivera", decisionId: "D-112", status: "pending", deadline: "Next Week" },
];

export default function ActionItemTracker() {
    return (
        <div className="p-8 rounded-3xl border border-[#1a1a1a] bg-[#0f0f0f] space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold font-lexend">Action Accountability</h3>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Linked to Decision Assets</p>
                </div>
                <button className="text-xs bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg border border-white/10 transition-colors">
                    View Filtered By Owner
                </button>
            </div>

            <div className="space-y-3">
                {actions.map((action) => (
                    <div key={action.id} className="group p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all flex items-start gap-4">
                        <div className="mt-1">
                            {action.status === "completed" ? (
                                <CheckCircle2 size={18} className="text-emerald-500" />
                            ) : action.status === "in-progress" ? (
                                <Clock size={18} className="text-amber-500" />
                            ) : (
                                <Circle size={18} className="text-slate-600" />
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter bg-indigo-500/10 px-2 py-0.5 rounded">
                                    Node {action.decisionId}
                                </span>
                                <span className="text-[10px] text-slate-500">{action.deadline}</span>
                            </div>
                            <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{action.text}</p>

                            <div className="flex items-center gap-2 mt-3 text-[10px] text-slate-500">
                                <User size={12} />
                                <span>{action.owner}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
