import Link from 'next/link';
import type { ReactNode } from 'react';

interface AuthShellProps {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer: ReactNode;
}

export default function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
    return (
        <main className="min-h-screen grid lg:grid-cols-[1fr_1.1fr]">
            <aside className="hidden lg:flex flex-col justify-between bg-paper-deep border-r border-line p-12">
                <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
                    Yorune
                </Link>
                <div className="max-w-sm">
                    <p className="font-serif text-4xl leading-tight">
                        Find a free desk. Book it. Get on with your day.
                    </p>
                    <p className="mt-6 text-muted leading-relaxed">
                        Once you start booking a slot, it is held for you, so nobody else can grab it
                        while you are typing in the time.
                    </p>
                </div>
                <p className="text-sm text-muted">Desks, rooms and cabins, by the hour.</p>
            </aside>

            <section className="flex flex-col px-6 py-8 sm:px-12">
                <Link href="/" className="lg:hidden font-serif text-2xl font-semibold tracking-tight">
                    Yorune
                </Link>
                <div className="flex-1 flex items-center">
                    <div className="w-full max-w-sm mx-auto py-12">
                        <h1 className="font-serif text-3xl font-semibold tracking-tight">{title}</h1>
                        <p className="mt-2 text-muted">{subtitle}</p>
                        <div className="mt-8">{children}</div>
                        <p className="mt-8 text-sm text-muted">{footer}</p>
                    </div>
                </div>
            </section>
        </main>
    );
}