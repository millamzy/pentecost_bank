import { BottomNav } from "@/components/layout/BottomNav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pb-24">
            <main className="max-w-md mx-auto min-h-screen bg-white dark:bg-neutral-900 sm:border-x sm:border-neutral-200 dark:sm:border-neutral-800 shadow-2xl shadow-neutral-200/50 dark:shadow-none overflow-hidden relative">
                {children}
            </main>
            <BottomNav />
        </div>
    );
}
