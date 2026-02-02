import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function TransferPage() {
    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Transfer</h1>
            </div>

            <div className="p-6 rounded-2xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 text-center space-y-2">
                <p className="font-medium text-primary-900 dark:text-primary-100">Quick Transfer</p>
                <p className="text-sm text-primary-600 dark:text-primary-300">Send money to saved beneficiaries instantly.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* Placeholder for transfer options */}
                {['To Pentecost Account', 'To Other Banks', 'Benificiaries'].map((item) => (
                    <button key={item} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                        <span className="font-medium">{item}</span>
                        <span className="text-neutral-400">→</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
