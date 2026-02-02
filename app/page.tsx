"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Lock, Phone, ArrowRight, Fingerprint, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";

import { SplashScreen } from "@/components/SplashScreen";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <SplashScreen />;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  const handleBiometric = () => {
    toast.success("Face ID Verified");
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  }

  return (
    <div className="min-h-screen w-full bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-primary-900 to-primary-800 rounded-b-[3rem] shadow-2xl z-0" />
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse z-0" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-secondary-500/10 rounded-full blur-3xl z-0" />

      <main className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800 z-10 overflow-hidden animate-slide-up">

        {/* Header Section */}
        <div className="bg-primary-50 dark:bg-neutral-800/50 p-8 pt-10 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4 text-primary-600">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white leading-tight">
            Pentecost <br /> <span className="text-primary-600">Microfinance Bank</span>
          </h1>
          <p className="text-xs text-neutral-500 mt-2 uppercase tracking-widest font-medium">Mobile Banking</p>
        </div>

        {/* Form Section */}
        <div className="p-8 space-y-6">
          <div className="space-y-1 text-center mb-2">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">Welcome Back</h2>
            <p className="text-sm text-neutral-500">Sign in to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Account Number"
              placeholder="0123456789"
              leftIcon={<Phone className="w-4 h-4" />}
              className="bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
            />

            <div>
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4" />}
                className="bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
              />
              <div className="flex justify-end mt-2">
                <Link href="/forgot-password" className="text-xs font-semibold text-primary-600 hover:text-primary-700">
                  Forgot Password?
                </Link>
              </div>
            </div>

            <Button isLoading={isLoading} size="lg" className="w-full h-12 shadow-primary-600/20 shadow-lg">
              Sign In
            </Button>

            <div className="relative flex items-center gap-3 py-1">
              <span className="h-px bg-neutral-200 dark:bg-neutral-800 flex-1" />
              <span className="text-[10px] text-neutral-400 uppercase font-bold">Or</span>
              <span className="h-px bg-neutral-200 dark:bg-neutral-800 flex-1" />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleBiometric}
              className="w-full h-12 border-dashed border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800"
            >
              <Fingerprint className="mr-2 w-5 h-5 text-primary-600" />
              Biometric Login
            </Button>
          </form>

          <div className="text-center pt-2">
            <p className="text-xs text-neutral-500">
              Don't have an account?{' '}
              <Link href="/signup" className="font-bold text-primary-600 hover:underline">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </main>

      <div className="absolute bottom-6 text-center text-xs text-black/20 dark:text-white/20 font-medium">
        Secured by Pentecost Bank &copy; 2026
      </div>
    </div>
  );
}
