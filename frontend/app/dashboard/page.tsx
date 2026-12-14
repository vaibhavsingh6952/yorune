'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchWithAuth } from '@/lib/api';
import BookingModal from '@/components/BookingModal';

interface Resource {
    id: number;
    name: string;
    type: string;
    capacity: number;
    location: string;
}

export default function DashboardPage() {
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
    const [notice, setNotice] = useState('');
    const [filter, setFilter] = useState('All');
    const router = useRouter();

    const load = useCallback(() => {
        fetchWithAuth('/resources')
            .then((data) => {
                setLoadError('');
                setResources(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                console.error('Failed to load resources', err);
                setLoadError('We could not load the spaces. Check your connection and try again.');
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    useEffect(() => {
        if (!notice) return;
        const t = setTimeout(() => setNotice(''), 6000);
        return () => clearTimeout(t);
    }, [notice]);

    const types = useMemo(() => ['All', ...Array.from(new Set(resources.map((r) => r.type)))], [resources]);
    const visible = filter === 'All' ? resources : resources.filter((r) => r.type === filter);

    const handleSignOut = async () => {
        try {
            await fetchWithAuth('/auth/logout', { method: 'POST' });
        } catch {
            // Even if the call fails, send the user back to the start page.
        }
        router.push('/');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-paper text-ink">
            <header className="border-b border-line">
                <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
                        Yorune
                    </Link>
                    <button onClick={handleSignOut} className="text-sm font-medium text-muted hover:text-ink">
                        Sign out
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="font-serif text-4xl font-semibold tracking-tight">Book a space</h1>
                <p className="mt-2 text-muted">Pick a space below, then choose the hours you need.</p>

                {notice && (
                    <p role="status" className="mt-6 border-l-2 border-green-700 bg-green-50 px-4 py-3 text-green-900">
                        {notice}
                    </p>
                )}

                {loading && <p className="mt-12 text-muted">Loading spaces...</p>}

                {!loading && loadError && (
                    <div className="mt-12">
                        <p className="text-red-800">{loadError}</p>
                        <button
                            onClick={() => {
                                setLoading(true);
                                load();
                            }}
                            className="mt-3 font-medium text-accent underline underline-offset-2"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !loadError && resources.length === 0 && (
                    <p className="mt-12 text-muted">No spaces are listed yet. Check back soon.</p>
                )}

                {!loading && !loadError && resources.length > 0 && (
                    <>
                        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by type">
                            {types.map((t) => (
                                <button
                                    key={t}
                                    role="tab"
                                    aria-selected={filter === t}
                                    onClick={() => setFilter(t)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                                        filter === t
                                            ? 'bg-ink text-white border-ink'
                                            : 'bg-transparent text-muted border-line hover:border-ink hover:text-ink'
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>

                        <ul className="mt-6 border-t border-ink">
                            {visible.map((resource) => (
                                <li
                                    key={resource.id}
                                    className="grid sm:grid-cols-[1fr_auto] items-center gap-x-8 gap-y-4 py-6 border-b border-line"
                                >
                                    <div>
                                        <h2 className="font-serif text-2xl font-semibold">{resource.name}</h2>
                                        <p className="mt-1 text-muted text-sm">
                                            {resource.type} &middot; {resource.location} &middot; Fits {resource.capacity}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedResource(resource)}
                                        className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-md font-medium transition-colors justify-self-start sm:justify-self-end"
                                    >
                                        Book this space
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </main>

            {selectedResource && (
                <BookingModal
                    resource={selectedResource}
                    onClose={() => setSelectedResource(null)}
                    onSuccess={() => setNotice(`Booked. ${selectedResource.name} is reserved for you.`)}
                />
            )}
        </div>
    );
}