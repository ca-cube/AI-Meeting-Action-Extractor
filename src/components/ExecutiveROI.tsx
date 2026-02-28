"use client";

import React from "react";
import { TrendingDown, Users, Zap, DollarSign } from "lucide-react";

export default function ExecutiveROI() {
    return (
        <div className="p-8 rounded-3xl border border-[#1a1a1a] bg-[#0f0f0f] relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="text-xl font-bold font-lexend mb-1">Structural Moat & ROI</h3>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-8">Coordination Waste Reduction Simulation</p>

                <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <ROIMetric
                            icon={<TrendingDown className="text-emerald-400" />}
                            label="Coordination Waste"
                            value="-14.2%"
                            detail="Reduction in re-discussion rate"
                        />
                        <ROIMetric
                            icon={<Zap className="text-indigo-400" />}
                            label="Decision Velocity"
                            value="+22.5%"
                            detail="Faster propagation across nodes"
                        />
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-center text-center">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                            <DollarSign className="text-emerald-400" size={24} />
                        </div>
                        <h4 className="text-3xl font-bold font-lexend text-emerald-400">$2.3M</h4>
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">Projected Annual Savings</p>
                        <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                            Based on a 600-person SaaS benchmark with 5% reduction in latent coordination waste.
                        </p>
                    </div>
                </div>

                <div className="mt-10 pt-8 border-t border-white/10">
                    <div className="flex items-center justify-between items-center mb-4">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bottleneck Prediction</h4>
                        <span className="text-[10px] text-indigo-400 font-bold">92% Confidence</span>
                    </div>
                    <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                        <div className="flex items-center gap-3">
                            <Users size={16} className="text-indigo-400" />
                            <p className="text-sm text-slate-300">
                                Structural bottleneck detected in <strong>Product-Engineering</strong> link layer.
                                Slippage risk: High (Est. 4-day delay in Q3).
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500/5 blur-3xl rounded-full"></div>
        </div>
    );
}

function ROIMetric({ icon, label, value, detail }: { icon: React.ReactNode, label: string, value: string, detail: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                {icon}
            </div>
            <div>
                <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold">{value}</span>
                    <span className="text-xs text-slate-300">{label}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">{detail}</p>
            </div>
        </div>
    );
}
