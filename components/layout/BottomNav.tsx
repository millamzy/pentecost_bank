"use client";

import { Home, PieChart, CreditCard, User, MoreHorizontal, ArrowRightLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: "Home", href: "/dashboard", icon: Home },
        { label: "Save", href: "/dashboard/savings", icon: PieChart },
        { label: "Transfer", href: "/dashboard/transfer", icon: ArrowRightLeft, isFab: true },
        { label: "Cards", href: "/dashboard/cards", icon: CreditCard },
        { label: "More", href: "/dashboard/more", icon: MoreHorizontal },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-t border-neutral-200 dark:border-neutral-800 pb-safe-area-bottom animate-slide-up" style={{ animationDelay: '800ms' }}>
            <div className="flex items-end justify-between px-4 sm:px-8 h-16 sm:h-20 max-w-lg mx-auto relative">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    if (item.isFab) {
                        return (
                            <div key={item.label} className="relative -top-6 flex flex-col items-center">
                                <Link
                                    href={item.href}
                                    className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-500 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/40 hover:scale-110 active:scale-95 transition-all duration-300 animate-pulse-slow ring-4 ring-white dark:ring-neutral-900"
                                >
                                    <Icon className="w-6 h-6 text-white" />
                                </Link>
                                <span className="text-[10px] font-medium mt-1 text-neutral-500 dark:text-neutral-400">
                                    {item.label}
                                </span>
                            </div>
                        )
                    }

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 active:scale-90",
                                isActive
                                    ? "text-primary-600 dark:text-primary-400 -translate-y-1"
                                    : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:-translate-y-0.5"
                            )}
                        >
                            <Icon className={cn("w-6 h-6 transition-all duration-300", isActive && "fill-current/20 scale-110")} />
                            <span className={cn("text-[10px] font-medium transition-all duration-300", isActive && "font-bold")}>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
