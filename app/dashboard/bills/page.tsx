"use client";

import { useState } from "react";
import { ArrowLeft, Check, ChevronDown, CreditCard, Tv, ShoppingBag, Shield, Zap, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const CATEGORIES = [
    { id: "cable", name: "Cable TV", icon: Tv, color: "bg-blue-100 text-blue-600" },
    { id: "electricity", name: "Electricity", icon: Zap, color: "bg-yellow-100 text-yellow-600" },
    { id: "betting", name: "Betting", icon: Gamepad2, color: "bg-green-100 text-green-600" },
    { id: "ecommerce", name: "Ecommerce", icon: ShoppingBag, color: "bg-purple-100 text-purple-600" },
    { id: "insurance", name: "Insurance", icon: Shield, color: "bg-pink-100 text-pink-600" },
];

const PROVIDERS: Record<string, string[]> = {
    cable: ["DSTV", "GOTV", "StarTimes"],
    electricity: ["IKEDC", "EKEDC", "AEDC", "IBEDC"],
    betting: ["Bet9ja", "SportyBet", "1xBet"],
    ecommerce: ["Jumia", "Konga", "Amazon"],
    insurance: ["AXA Mansard", "Leadway", "AIICO"],
};

export default function BillsPage() {
    const [category, setCategory] = useState("");
    const [provider, setProvider] = useState("");
    const [customerId, setCustomerId] = useState("");
    const [amount, setAmount] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Bill payment successful!");
            // Reset form
            setCategory("");
            setProvider("");
            setCustomerId("");
            setAmount("");
        }, 1500);
    };

    return (
        <div className="p-6 space-y-6 animate-fade-in pb-24">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Pay Bills</h1>
            </div>

            <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center text-primary-600 dark:text-primary-300">
                    <CreditCard className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-xs text-neutral-500 font-medium uppercase">Wallet Balance</p>
                    <p className="text-lg font-bold text-neutral-900 dark:text-white">₦ 2,540,300.00</p>
                </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
                {/* Category Dropdown */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        Bill Category
                    </label>
                    <div className="relative">
                        <select
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                setProvider(""); // Reset provider when category changes
                            }}
                            className="w-full h-14 pl-4 pr-10 rounded-xl border border-neutral-200 bg-white dark:bg-neutral-900 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 appearance-none bg-none transition-all outline-none"
                            required
                        >
                            <option value="" disabled>Select a category</option>
                            {CATEGORIES.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none w-5 h-5" />
                    </div>
                </div>

                {/* Dynamic Provider Dropdown (only shows if category selected) */}
                {category && (
                    <div className="space-y-2 animate-slide-up">
                        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                            Service Provider
                        </label>
                        <div className="relative">
                            <select
                                value={provider}
                                onChange={(e) => setProvider(e.target.value)}
                                className="w-full h-14 pl-4 pr-10 rounded-xl border border-neutral-200 bg-white dark:bg-neutral-900 dark:border-neutral-800 focus:ring-2 focus:ring-primary-500 appearance-none bg-none transition-all outline-none"
                                required
                            >
                                <option value="" disabled>Select Provider</option>
                                {PROVIDERS[category]?.map((p) => (
                                    <option key={p} value={p}>
                                        {p}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none">
                                <ChevronDown className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                )}

                {/* Additional Inputs */}
                <div className="space-y-4">
                    <Input
                        label={category === 'electricity' ? "Meter Number" : "Customer ID / Smart Card No"}
                        placeholder="Enter ID number"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        required
                    />
                    <Input
                        label="Amount"
                        type="number"
                        leftIcon={<span className="font-bold text-neutral-500">₦</span>}
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />
                </div>

                <Button
                    type="submit"
                    isLoading={isLoading}
                    className="w-full shadow-lg shadow-primary-500/20"
                    size="lg"
                    disabled={!category || !provider || !amount}
                >
                    Pay Bill
                </Button>
            </form>
        </div>
    );
}
