import { ArrowLeft, User, HelpCircle, LogOut, FileText, Settings, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function MorePage() {
    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">More</h1>
            </div>

            <div className="space-y-1">
                {[
                    { label: "Profile Settings", icon: User },
                    { label: "Account Statements", icon: FileText },
                    { label: "Install App", icon: Download },
                    { label: "Support & Help", icon: HelpCircle },
                    { label: "App Settings", icon: Settings },
                ].map((item) => (
                    <button key={item.label} className="w-full flex items-center p-4 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mr-4">
                            <item.icon className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                        </div>
                        <span className="font-medium flex-1 text-left">{item.label}</span>
                        <span className="text-neutral-400">›</span>
                    </button>
                ))}
            </div>

            <Button variant="danger" className="w-full mt-8">
                <LogOut className="w-4 h-4 mr-2" /> Log Out
            </Button>
        </div>
    );
}
