"use client";

import React from "react";
import {
    BarChart3,
    BrainCircuit,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Clock,
    Cpu,
    GitBranch,
    GitMerge,
    LayoutDashboard,
    MessageSquare,
    Network,
    ShieldCheck,
    TrendingUp,
    Users
} from "lucide-react";
import { motion } from "framer-motion";
import DecisionGraph from "@/components/DecisionGraph";
import AccountabilityHeatmap from "@/components/AccountabilityHeatmap";
import ActionItemTracker from "@/components/ActionItemTracker";
import ExecutiveROI from "@/components/ExecutiveROI";

import Link from "next/link";
import { useState } from "react";

export default function Dashboard() {
    const [selectedDecision, setSelectedDecision] = useState<any>(null);

    return (
        <div className="flex min-h-screen bg-[#050505] text-white overflow-hidden relative">

            {/* Decision Detail Overlay (Simulation) */}
            {selectedDecision && (
                <div className="absolute inset-0 z-50 flex items-center justify-end p-10 bg-black/40 backdrop-blur-sm">
                    <motion.div
                        initial={{ x: 400, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="w-[500px] h-full glass bg-[#0f0f0f]/90 p-10 border-l border-white/10 shadow-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-10">
                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full">
                                Asset Node #{Math.floor(Math.random() * 900) + 100}
                            </span>
                            <button
                                onClick={() => setSelectedDecision(null)}
                                className="text-slate-400 hover:text-white"
                            >Close</button>
                        </div>

                        <h2 className="text-3xl font-bold font-lexend mb-4">{selectedDecision.intent}</h2>

                        <div className="space-y-8 mt-10">
                            <DetailItem label="Owner & Reliability" value={`${selectedDecision.owner} (94%)`} />
                            <DetailItem label="Temporal Status" value={selectedDecision.status} />
                            <DetailItem label="AI Confidence" value={selectedDecision.confidence} />
                            <DetailItem label="Parent Meeting" value="Weekly Engineering Sync (Oct 12)" />

                            <div className="pt-8 border-t border-white/5">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Structural Dependencies</h4>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs">Cloudflare Migration</span>
                                    <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs">API v3.0 Specs</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto space-y-4">
                            <button className="w-full py-4 rounded-xl bg-indigo-600 font-bold hover:bg-indigo-500 transition-colors">
                                Edit Decision Asset
                            </button>
                            <button className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-bold hover:bg-white/10 transition-colors">
                                Export to Linear
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
            {/* Sidebar */}
            <aside className="w-[260px] border-r border-[#1a1a1a] bg-[#0a0a0a] flex flex-col p-6 gap-8">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <BrainCircuit className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold font-lexend tracking-tight">ODI</span>
                </div>

                <Link href="/">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active />
                </Link>
                <Link href="#graph">
                    <SidebarItem icon={<Network size={20} />} label="Decision Graph" />
                </Link>
                <Link href="/meetings">
                    <SidebarItem icon={<MessageSquare size={20} />} label="Meeting Feed" />
                </Link>
                <Link href="#analytics">
                    <SidebarItem icon={<BarChart3 size={20} />} label="Analytics" />
                </Link>
                <Link href="#accountability">
                    <SidebarItem icon={<Users size={20} />} label="Accountability" />
                </Link>

                <div className="mt-auto pt-8 border-t border-[#1a1a1a]">
                    <div className="px-2 py-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 mb-4">
                        <p className="text-xs text-indigo-300 font-medium mb-1 uppercase tracking-wider">System Status</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-sm font-medium">Intelligence Core Online</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
                {/* Header */}
                <header className="h-20 border-b border-[#1a1a1a] flex items-center justify-between px-10 glass sticky top-0 z-10">
                    <div>
                        <h1 className="text-2xl font-bold font-lexend">Decision Intelligence <span className="text-indigo-500">Executive</span></h1>
                        <p className="text-sm text-slate-400">Continuous modeling of organizational decision flow</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#333]">
                            <Clock size={16} className="text-indigo-400" />
                            <span className="text-sm font-medium">Velocity: 4.2d / Dec</span>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-[#333] bg-[#1a1a1a] flex items-center justify-center">
                            <ShieldCheck size={20} className="text-indigo-400" />
                        </div>
                    </div>
                </header>

                {/* Dashboard Grid */}
                <div className="p-10 max-w-7xl mx-auto space-y-10">

                    {/* Top Metrics */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <MetricCard
                            title="Active Thread Count"
                            value="24"
                            change="+12%"
                            icon={<GitBranch className="text-indigo-400" />}
                        />
                        <MetricCard
                            title="Decision Velocity"
                            value="88%"
                            change="+5.2%"
                            icon={<TrendingUp className="text-emerald-400" />}
                        />
                        <MetricCard
                            title="Extraction Precision"
                            value="99.4%"
                            change="Stable"
                            icon={<Cpu className="text-purple-400" />}
                        />
                        <MetricCard
                            title="Completion Probability"
                            value="76.2%"
                            change="-2.1%"
                            icon={<CheckCircle2 className="text-amber-400" />}
                        />
                    </section>

                    <section id="graph" className="grid grid-cols-1 lg:grid-cols-3 gap-8 scroll-mt-24">
                        <div className="lg:col-span-2">
                            <DecisionGraph onNodeClick={setSelectedDecision} />
                        </div>
                        <div className="relative overflow-hidden rounded-3xl border border-[#1a1a1a] bg-[#0f0f0f] p-8 flex flex-col justify-center">
                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold font-lexend leading-tight mb-4">
                                    Decisions are <span className="gradient-text">assets</span>,<br />not conversations.
                                </h2>
                                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                    Our Decision Flow Engine links D1 (Week 1) to D2 (Week 3) automatically,
                                    detecting ownership decay and structural bottlenecks.
                                </p>
                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                                            <GitMerge size={16} className="text-indigo-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Cross-meeting linking</p>
                                            <p className="text-xs text-slate-500">Autonomous GNN propagation</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                                            <Users size={16} className="text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Reliability Scoring</p>
                                            <p className="text-xs text-slate-500">Bayesian owner modeling</p>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-colors font-semibold flex items-center justify-center gap-2 group">
                                    Open Engine
                                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Recent Decisions Table */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold font-lexend">Recent Decision Nodes</h3>
                            <button className="text-sm text-indigo-400 hover:underline">View all nodes</button>
                        </div>

                        <div className="glass overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-white/5 border-b border-white/5">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Intent / Node</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Owner</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Deadline</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Confidence</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    <DecisionRow
                                        intent="Shift Infrastructure to Rust"
                                        owner="Sarah Chen"
                                        deadline="Apr 24"
                                        confidence="98.2%"
                                        status="Propagation"
                                        onClick={() => setSelectedDecision({ intent: "Shift Infrastructure to Rust", owner: "Sarah Chen", status: "Propagation", confidence: "98.2%" })}
                                    />
                                    <DecisionRow
                                        intent="Q3 Market Expansion Plan"
                                        owner="Marc Rivera"
                                        deadline="May 12"
                                        confidence="91.5%"
                                        status="Pending Dependency"
                                        onClick={() => setSelectedDecision({ intent: "Q3 Market Expansion Plan", owner: "Marc Rivera", status: "Pending Dependency", confidence: "91.5%" })}
                                    />
                                    <DecisionRow
                                        intent="API Rate Limit Adjustment"
                                        owner="Alex K."
                                        deadline="Tomorrow"
                                        confidence="99.7%"
                                        status="Executed"
                                        onClick={() => setSelectedDecision({ intent: "API Rate Limit Adjustment", owner: "Alex K.", status: "Executed", confidence: "99.7%" })}
                                    />
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* New Section: Accountability & Insights */}
                    <section id="accountability" className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10 scroll-mt-24">
                        <AccountabilityHeatmap />
                        <ActionItemTracker />
                        <ExecutiveROI />
                    </section>

                </div>
            </main>
        </div>
    );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
      ${active
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                : "text-slate-400 hover:text-white hover:bg-white/5"}
    `}>
            {icon}
            <span className="font-medium">{label}</span>
        </div>
    );
}

function MetricCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
    const isNegative = change.startsWith("-");
    return (
        <motion.div
            whileHover={{ translateY: -5 }}
            className="p-6 rounded-2xl bg-[#0f0f0f] border border-[#1a1a1a] space-y-4"
        >
            <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    {icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${isNegative ? "bg-red-500/10 text-red-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                    {change}
                </span>
            </div>
            <div>
                <h4 className="text-slate-400 text-xs uppercase tracking-widest font-bold">{title}</h4>
                <p className="text-3xl font-bold mt-1 font-lexend">{value}</p>
            </div>
        </motion.div>
    );
}

function DecisionRow({ intent, owner, deadline, confidence, status, onClick }: { intent: string, owner: string, deadline: string, confidence: string, status: string, onClick?: () => void }) {
    return (
        <tr onClick={onClick} className="hover:bg-white/2 transition-colors group cursor-pointer">
            <td className="px-6 py-5">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform"></div>
                    <span className="font-medium text-slate-200">{intent}</span>
                </div>
            </td>
            <td className="px-6 py-5">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700"></div>
                    <span className="text-sm text-slate-300">{owner}</span>
                </div>
            </td>
            <td className="px-6 py-5 text-sm text-slate-400">{deadline}</td>
            <td className="px-6 py-5">
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden max-w-[80px]">
                        <div className="h-full bg-indigo-500" style={{ width: confidence }}></div>
                    </div>
                    <span className="text-xs text-slate-400">{confidence}</span>
                </div>
            </td>
            <td className="px-6 py-5">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${status === "Executed" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                        status === "Propagation" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" :
                            "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}>
                    {status}
                </span>
            </td>
        </tr>
    );
}

function DetailItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="space-y-1">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{label}</p>
            <p className="text-lg text-slate-200 font-medium">{value}</p>
        </div>
    );
}
