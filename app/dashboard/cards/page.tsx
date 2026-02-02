import { ArrowLeft, CreditCard, Lock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function CardsPage() {
    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-xl font-bold">My Cards</h1>
            </div>

            <div className="w-full aspect-[1.586] rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-700 text-white p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="flex justify-between items-start">
                    <span className="font-bold tracking-widest text-lg">Pentecost</span>
                    <ContactlessIcon />
                </div>

                <div className="space-y-4">
                    <div className="flex gap-4 items-center">
                        <div className="w-12 h-8 bg-yellow-500/20 rounded-md flex relative overflow-hidden">
                            <div className="w-8 h-8 rounded-full bg-red-500/80 absolute -left-2" />
                            <div className="w-8 h-8 rounded-full bg-yellow-500/80 absolute -right-0 -left-1 mix-blend-multiply" />
                        </div>
                    </div>
                    <div className="flex justify-between items-end">
                        <div className="space-y-1">
                            <p className="text-xs text-neutral-400">Card Holder</p>
                            <p className="font-medium tracking-wide">JOHN DOE</p>
                        </div>
                        <p className="text-lg font-mono tracking-widest">•••• 4242</p>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start h-14">
                    <Lock className="w-5 h-5 mr-3 text-red-500" />
                    Block Card
                </Button>
                <Button variant="outline" className="w-full justify-start h-14">
                    <CreditCard className="w-5 h-5 mr-3" />
                    Card Settings
                </Button>
            </div>
        </div>
    );
}

function ContactlessIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.833-2.833-5.5-3" />
            <path d="M15.5 17.5a5.5 5.5 0 0 0-4-10" />
            <path d="M18.5 20.5a8.5 8.5 0 0 0-5-15" />
        </svg>
    )
}
