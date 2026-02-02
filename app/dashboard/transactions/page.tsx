import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function TransactionsPage() {
    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">Transaction History</h1>
            </div>

            <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 border-b border-neutral-100 dark:border-neutral-800 last:border-none">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-lg">
                                ⚡
                            </div>
                            <div>
                                <p className="text-sm font-bold text-neutral-900 dark:text-white">Electric Bill</p>
                                <p className="text-xs text-neutral-500">Yesterday, 4:30 PM</p>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-neutral-900 dark:text-white">- ₦2,500</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
