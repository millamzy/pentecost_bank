"use client";

import { ArrowLeft, Check, Smartphone, Wifi, CreditCard } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const NETWORKS = [
    { id: "mtn", name: "MTN", color: "bg-yellow-400 text-black border-yellow-500" },
    { id: "airtel", name: "Airtel", color: "bg-red-500 text-white border-red-600" },
    { id: "glo", name: "Glo", color: "bg-green-500 text-white border-green-600" },
    { id: "9mobile", name: "9mobile", color: "bg-green-900 text-white border-green-950" },
];

const TYPES = [
    { id: "airtime", label: "Top-up Airtime", icon: Smartphone },
    { id: "data", label: "Buy Data", icon: Wifi },
];

export default function TopupPage() {
    const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
    const [selectedType, setSelectedType] = useState<string>("airtime");
    const [phone, setPhone] = useState("");
    const [amount, setAmount] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleTopup = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedNetwork) {
            toast.error("Please select a network provider");
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast.success(`${selectedType === 'airtime' ? 'Airtime' : 'Data'} purchase successful!`);
            setPhone("");
            setAmount("");
        }, 1500);
    };

    return (
        <div className="p-6 space-y-6 animate-fade-in pb-24">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Top-up</h1>
            </div>

            <form onSubmit={handleTopup} className="space-y-8">

                {/* Type Selection */}
                <div className="grid grid-cols-2 gap-4">
                    {TYPES.map((type) => {
                        const isSelected = selectedType === type.id;
                        const Icon = type.icon;
                        return (
                            <button
                                key={type.id}
                                type="button"
                                onClick={() => setSelectedType(type.id)}
                                className={cn(
                                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 gap-3",
                                    isSelected
                                        ? "border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                                        : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-primary-200"
                                )}
                            >
                                <Icon className={cn("w-6 h-6", isSelected && "fill-current")} />
                                <span className="font-semibold text-sm">{type.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Network Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Select Network</label>
                    <div className="grid grid-cols-4 gap-3">
                        {NETWORKS.map((network) => {
                            const isSelected = selectedNetwork === network.id;
                            return (
                                <button
                                    key={network.id}
                                    type="button"
                                    onClick={() => setSelectedNetwork(network.id)}
                                    className={cn(
                                        "aspect-square rounded-2xl flex items-center justify-center border-2 transition-transform active:scale-95 shadow-sm font-bold text-xs relative overflow-hidden",
                                        network.color,
                                        isSelected ? "ring-4 ring-offset-2 ring-primary-500 scale-105 border-transparent" : "opacity-80 hover:opacity-100 hover:scale-105 border-transparent"
                                    )}
                                >
                                    {network.name}
                                    {isSelected && (
                                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                            <Check className="w-6 h-6 text-white" />
                                        </div>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Details Input */}
                <div className="space-y-4">
                    <Input
                        label="Phone Number"
                        placeholder="080 1234 5678"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                    <Input
                        label="Amount"
                        placeholder="0.00"
                        type="number"
                        leftIcon={<span className="text-neutral-500 font-bold">₦</span>}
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
                    disabled={!selectedNetwork || !phone || !amount}
                >
                    Pay {amount ? `₦${Number(amount).toLocaleString()}` : ''}
                </Button>

            </form>
        </div>
    );
}
