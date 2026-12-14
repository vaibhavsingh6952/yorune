'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchWithAuth } from '@/lib/api';
import AuthShell from '@/components/AuthShell';

const inputClass =
    'w-full bg-white border border-line rounded-md px-3.5 py-2.5 text-ink placeholder:text-stone-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault(); // stop the browser from refreshing when the form is submitted
        setError('');
        setSubmitting(true);

        try {
            // fetchWithAuth bootstraps the XSRF cookie, sends X-XSRF-TOKEN and
            // credentials: 'include' so the HttpOnly auth cookie is stored on success.
            await fetchWithAuth('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });
            router.push('/dashboard');
        } catch (err: unknown) {
            setError(
                err instanceof Error && err.message && err.message !== 'API request failed'
                    ? err.message
                    : 'Invalid email or password',
            );
            setSubmitting(false);
        }
    };

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to see what is free today."
            footer={
                <>
                    New here?{' '}
                    <Link href="/signup" className="text-accent font-medium underline underline-offset-2 hover:text-accent-dark">
                        Create an account
                    </Link>
                </>
            }
        >
            {error && (
                <p role="alert" className="mb-5 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-sm text-red-800">
                    {error}
                </p>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium mb-1.5">Password</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={inputClass}
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-accent hover:bg-accent-dark text-white py-3 rounded-md font-medium transition-colors disabled:opacity-60"
                >
                    {submitting ? 'Logging in...' : 'Log in'}
                </button>
            </form>
        </AuthShell>
    );
}