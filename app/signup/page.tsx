"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Account created successfully!");
        setTimeout(() => router.push("/dashboard"), 1000);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-neutral-900 p-6 flex flex-col max-w-md mx-auto">
            <div className="mb-8">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="-ml-3">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold mt-4">Create Account</h1>
                <p className="text-neutral-500 mt-2">Join Pentecost Bank today.</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-4 flex-1">
                <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" placeholder="John" required />
                    <Input label="Last Name" placeholder="Doe" required />
                </div>
                <Input label="Email Address" type="email" placeholder="john@example.com" required />
                <Input label="Phone Number" type="tel" placeholder="080 1234 5678" required />
                <Input label="BVN" placeholder="12345678901" required />
                <Input label="Password" type="password" placeholder="••••••••" required />

                <Button size="lg" className="w-full mt-6">Create Account</Button>
            </form>
        </div>
    );
}
