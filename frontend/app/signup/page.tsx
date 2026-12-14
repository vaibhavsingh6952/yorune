'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchWithAuth } from '@/lib/api';
import AuthShell from '@/components/AuthShell';

const inputClass =
    'w-full bg-white border border-line rounded-md px-3.5 py-2.5 text-ink placeholder:text-stone-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();

    const handleSignup = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            await fetchWithAuth('/auth/signup', {
                method: 'POST',
                body: JSON.stringify({ name, email, password }),
            });
            // Account created, send the user to the login page.
            router.push('/login');
        } catch (err: unknown) {
            setError(
                err instanceof Error && err.message && err.message !== 'API request failed'
                    ? err.message
                    : 'Signup failed. Please try again.',
            );
            setSubmitting(false);
        }
    };

    return (
        <AuthShell
            title="Create your account"
            subtitle="It takes about a minute. No card needed."
            footer={
                <>
                    Already have an account?{' '}
                    <Link href="/login" className="text-accent font-medium underline underline-offset-2 hover:text-accent-dark">
                        Log in
                    </Link>
                </>
            }
        >
            {error && (
                <p role="alert" className="mb-5 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-sm text-red-800">
                    {error}
                </p>
            )}

            <form onSubmit={handleSignup} className="space-y-5">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name</label>
                    <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                        required
                    />
                </div>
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
                        autoComplete="new-password"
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
                    {submitting ? 'Creating account...' : 'Create account'}
                </button>
            </form>
        </AuthShell>
    );
}