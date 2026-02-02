import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export function SplashScreen() {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-950 text-white animate-fade-out-delay">

            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] z-0 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-600 rounded-full blur-[100px] opacity-30 z-0" />

            {/* Logo Container */}
            <div className="relative z-10 flex flex-col items-center animate-bounce-in">
                <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl mb-6">
                    <ShieldCheck className="w-12 h-12 text-white" />
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-center">
                    Pentecost <br />
                    <span className="text-primary-500 text-lg uppercase tracking-[0.2em] font-medium">Microfinance Bank</span>
                </h1>
            </div>

            <div className="absolute bottom-10 z-10">
                <div className="w-10 h-10 border-4 border-primary-600 border-t-white rounded-full animate-spin" />
            </div>
        </div>
    );
}
