"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
    const handleReset = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Reset link sent to your email.");
    };

    return (
        <div className="min-h-screen bg-white dark:bg-neutral-900 p-6 flex flex-col max-w-md mx-auto">
            <div className="mb-8">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="-ml-3">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold mt-4">Reset Password</h1>
                <p className="text-neutral-500 mt-2">Enter your email to receive a reset link.</p>
            </div>

            <form onSubmit={handleReset} className="space-y-4">
                <Input label="Email Address" type="email" placeholder="john@example.com" required />
                <Button size="lg" className="w-full mt-6">Send Reset Link</Button>
            </form>
        </div>
    );
}
