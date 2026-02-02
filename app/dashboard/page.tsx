"use client";

import { Bell, Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, Wallet, PieChart, Activity } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";

export default function Dashboard() {
    const [showBalance, setShowBalance] = useState(true);
    const router = useRouter();

    const handleFeatureNotReady = () => {
        toast.info("This feature is coming soon!");
    }

    return (
        <div className="p-6 space-y-8 pb-20">
            {/* Header */}
            <header className="flex items-center justify-between animate-slide-up" style={{ animationDelay: '0ms' }}>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border-2 border-primary-200">
                        JD
                    </div>
                    <div>
                        <p className="text-xs text-neutral-500 font-medium">Good Morning,</p>
                        <h1 className="text-lg font-bold text-neutral-900 dark:text-white">John Doe</h1>
                    </div>
                </div>
                <button onClick={() => toast("You have 3 unread notifications")} className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                    <Bell className="w-6 h-6 text-neutral-600 dark:text-neutral-300" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-neutral-900 animate-pulse" />
                </button>
            </header>

            {/* Account Balance Card */}
            <div className="relative w-full p-6 rounded-3xl bg-gradient-to-br from-primary-900 to-primary-700 text-white shadow-xl shadow-primary-900/20 overflow-hidden group animate-slide-up" style={{ animationDelay: '100ms' }}>
                {/* Abstract BG */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/15 transition-colors duration-500 animate-float" />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500/20 blur-3xl rounded-full animate-float" />

                <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 animate-fade-in" style={{ animationDelay: '200ms' }}>
                            <ShieldCheck className="w-3 h-3 text-secondary-500" />
                            <span className="text-[10px] font-medium tracking-wide opacity-80">Tier 3 Account</span>
                        </div>
                        <button
                            onClick={() => setShowBalance(!showBalance)}
                            className="opacity-70 hover:opacity-100 transition-opacity hover:scale-110 active:scale-95 duration-200"
                        >
                            {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                    </div>

                    <div>
                        <p className="text-sm text-primary-200 font-medium mb-1 animate-slide-up" style={{ animationDelay: '300ms' }}>Total Balance</p>
                        <h2 className="text-4xl font-bold tracking-tight animate-scale-up origin-left" style={{ animationDelay: '400ms' }}>
                            {showBalance ? (
                                <span className="flex items-baseline">
                                    ₦ 2,540,300
                                    <span className="text-2xl opacity-70">.00</span>
                                </span>
                            ) : (
                                "**********"
                            )}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3 pt-2 animate-slide-up" style={{ animationDelay: '500ms' }}>
                        <Button onClick={() => router.push("/dashboard/transfer")} size="sm" className="bg-white text-primary-900 hover:bg-primary-50 border-none flex-1 shadow-lg shadow-black/5 active:scale-95 transition-all duration-300 hover:-translate-y-1">
                            <Plus className="w-4 h-4 mr-1" /> Add Money
                        </Button>
                        <Button onClick={() => router.push("/dashboard/transactions")} size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 flex-1 active:scale-95 transition-all duration-300 hover:-translate-y-1">
                            History
                        </Button>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <section className="animate-slide-up" style={{ animationDelay: '600ms' }}>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-4 gap-4">
                    {[
                        { label: "Transfer", icon: ArrowUpRight, color: "bg-blue-100 text-blue-600", href: "/dashboard/transfer" },
                        { label: "Top-up", icon: ArrowDownLeft, color: "bg-green-100 text-green-600", href: "/dashboard/topup" },
                        { label: "Bills", icon: Wallet, color: "bg-orange-100 text-orange-600", href: "/dashboard/bills" },
                        { label: "Saving", icon: PieChart, color: "bg-purple-100 text-purple-600", href: "/dashboard/savings" }
                    ].map((action, i) => (
                        <Link href={action.href} key={action.label} className="flex flex-col items-center gap-2 group">
                            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-active:scale-95 shadow-sm group-hover:shadow-md group-hover:animate-bounce-in", action.color)}>
                                <action.icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
                            </div>
                            <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300 transition-colors group-hover:text-primary-600">{action.label}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recent Transactions (Preview) */}
            <section className="animate-slide-up" style={{ animationDelay: '700ms' }}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white">Recent Activity</h3>
                    <Link href="/dashboard/transactions" className="text-xs text-primary-600 font-medium hover:underline hover:scale-105 transition-transform">See All</Link>
                </div>

                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between p-3 rounded-2xl bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md border border-neutral-100 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group animate-slide-up"
                            onClick={() => toast("Transaction details coming soon")}
                            style={{ animationDelay: `${800 + (i * 100)}ms` }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center text-lg shadow-inner group-hover:scale-110 transition-transform duration-300">
                                    {i === 1 ? '🍿' : i === 2 ? '⚡' : '🍔'}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-neutral-900 dark:text-white group-hover:text-primary-600 transition-colors">{i === 1 ? 'Netflix' : i === 2 ? 'Electricity' : 'McDonalds'}</p>
                                    <p className="text-xs text-neutral-500">Today, 9:41 AM</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform">- ₦4,500</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
