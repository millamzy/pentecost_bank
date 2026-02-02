import { ArrowLeft, PiggyBank, Target, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function SavingsPage() {
    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Savings</h1>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 p-6 rounded-2xl bg-secondary-500 text-white shadow-lg shadow-secondary-500/30">
                    <p className="text-secondary-100 text-sm font-medium">Total Savings</p>
                    <h2 className="text-3xl font-bold mt-1">₦ 450,000.00</h2>
                </div>

                {[
                    { label: "Regular", icon: PiggyBank, color: "bg-blue-500" },
                    { label: "Target", icon: Target, color: "bg-primary-500" },
                    { label: "Group", icon: Users, color: "bg-purple-500" },
                ].map((plan) => (
                    <button key={plan.label} className="p-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 shadow-sm flex flex-col items-center gap-3 hover:scale-105 transition-transform">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${plan.color}`}>
                            <plan.icon className="w-6 h-6" />
                        </div>
                        <span className="font-semibold text-sm">{plan.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
