import Link from 'next/link';

const steps = [
    {
        n: '1',
        title: 'Pick a space',
        body: 'Browse desks, meeting rooms and private cabins. Each one shows where it is and how many people it fits.',
    },
    {
        n: '2',
        title: 'Choose your hours',
        body: 'Set a start and end time. If someone is already booking that slot, you find out straight away, not at the front desk.',
    },
    {
        n: '3',
        title: 'Show up',
        body: 'That is it. Your booking is saved to your account and the slot is yours for the time you picked.',
    },
];

const spaces = [
    { name: 'Hot desks', note: 'Drop in for a few hours or a full day.' },
    { name: 'Meeting rooms', note: 'For client calls, interviews and team catch-ups.' },
    { name: 'Private cabins', note: 'A closed door when you need to get real work done.' },
];

const faqs = [
    {
        q: 'Do I need to pay to sign up?',
        a: 'No. Creating an account is free and takes about a minute. You only need an email and a password.',
    },
    {
        q: 'What if two people try to book the same slot?',
        a: 'Only one of them gets it. When a booking starts, the slot is locked on the server, so the second person is told it is taken instead of both ending up with the same desk.',
    },
    {
        q: 'Can I book for just an hour?',
        a: 'Yes. You choose the exact start and end time, so you book what you need and nothing more.',
    },
    {
        q: 'Do I need to install anything?',
        a: 'No. It works in any modern browser on your phone or laptop.',
    },
];

export default function Home() {
    return (
        <div className="bg-paper text-ink">
            <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-line">
                <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
                        Yorune
                    </Link>
                    <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
                        <a href="#how" className="hover:text-ink">How it works</a>
                        <a href="#spaces" className="hover:text-ink">Spaces</a>
                        <a href="#faq" className="hover:text-ink">FAQ</a>
                    </nav>
                    <div className="flex items-center gap-3 text-sm">
                        <Link href="/login" className="px-2 py-2 font-medium hover:text-accent">
                            Log in
                        </Link>
                        <Link
                            href="/signup"
                            className="bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-md font-medium transition-colors"
                        >
                            Sign up free
                        </Link>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero */}
                <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-[1.15fr_1fr] gap-14 items-center">
                    <div>
                        <p className="text-sm font-medium text-accent mb-5">Coworking, without the phone calls</p>
                        <h1 className="font-serif text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
                            Book a desk in under a minute.
                        </h1>
                        <p className="mt-6 text-lg text-muted leading-relaxed max-w-xl">
                            Yorune lets you reserve desks, meeting rooms and private cabins by the hour. See
                            what is free, pick your time, and the slot is yours.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <Link
                                href="/signup"
                                className="bg-accent hover:bg-accent-dark text-white px-7 py-3.5 rounded-md font-medium text-base transition-colors"
                            >
                                Create a free account
                            </Link>
                            <Link href="/login" className="font-medium underline underline-offset-4 decoration-line hover:decoration-accent">
                                I already have one
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-muted">Free to join. Takes about a minute.</p>
                    </div>

                    {/* A plain day timetable, drawn with table cells */}
                    <div aria-hidden="true" className="select-none">
                        <p className="text-xs uppercase tracking-widest text-muted mb-3">An example day</p>
                        <div className="border-t border-ink">
                            {[
                                { name: 'Desk 4', taken: [1, 2, 5] },
                                { name: 'Meeting room', taken: [0, 1, 4, 5, 6] },
                                { name: 'Cabin A', taken: [3, 4] },
                                { name: 'Desk 7', taken: [] as number[] },
                            ].map((row) => (
                                <div key={row.name} className="grid grid-cols-[110px_1fr] items-center border-b border-line py-3">
                                    <span className="text-sm font-medium">{row.name}</span>
                                    <div className="grid grid-cols-8 gap-1">
                                        {Array.from({ length: 8 }).map((_, i) => (
                                            <span
                                                key={i}
                                                className={`h-6 rounded-sm ${
                                                    row.taken.includes(i) ? 'bg-stone-300' : 'bg-accent/80'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                            <div className="grid grid-cols-[110px_1fr] pt-2 text-xs text-muted">
                                <span />
                                <div className="grid grid-cols-8">
                                    {['9', '10', '11', '12', '1', '2', '3', '4'].map((h) => (
                                        <span key={h}>{h}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 flex gap-6 text-xs text-muted">
                            <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-sm bg-accent/80" /> Free</span>
                            <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-sm bg-stone-300" /> Taken</span>
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section id="how" className="bg-paper-deep border-y border-line">
                    <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
                        <h2 className="font-serif text-4xl font-semibold tracking-tight max-w-lg">
                            Three steps, no back and forth.
                        </h2>
                        <ol className="mt-12 border-t border-ink">
                            {steps.map((s) => (
                                <li key={s.n} className="grid md:grid-cols-[80px_1fr_1.4fr] gap-x-8 gap-y-2 py-8 border-b border-line">
                                    <span className="font-serif text-3xl text-accent">{s.n}</span>
                                    <h3 className="font-serif text-2xl font-semibold">{s.title}</h3>
                                    <p className="text-muted leading-relaxed">{s.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Spaces */}
                <section id="spaces" className="mx-auto max-w-6xl px-6 py-20 md:py-24 grid md:grid-cols-[1fr_1.4fr] gap-12">
                    <div>
                        <h2 className="font-serif text-4xl font-semibold tracking-tight">
                            Whatever kind of day you are having.
                        </h2>
                        <p className="mt-5 text-muted leading-relaxed max-w-sm">
                            Some days you need a quiet seat. Some days you need a door that closes. Book
                            the one that fits.
                        </p>
                        <Link
                            href="/signup"
                            className="mt-8 inline-block bg-ink hover:bg-stone-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
                        >
                            See what is free
                        </Link>
                    </div>
                    <ul className="border-t border-ink self-start">
                        {spaces.map((s) => (
                            <li key={s.name} className="py-6 border-b border-line flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                                <span className="font-serif text-2xl font-semibold">{s.name}</span>
                                <span className="text-muted sm:text-right sm:max-w-xs">{s.note}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Why it can be trusted */}
                <section className="bg-ink text-paper">
                    <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 grid md:grid-cols-2 gap-12 items-start">
                        <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
                            No double bookings. Ever.
                        </h2>
                        <p className="text-lg leading-relaxed text-stone-300">
                            When two people go for the same slot at the same moment, only one booking goes
                            through. The slot is locked while it is being reserved, so you never turn up to
                            a desk that someone else has already been given.
                        </p>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="mx-auto max-w-3xl px-6 py-20 md:py-24">
                    <h2 className="font-serif text-4xl font-semibold tracking-tight">Questions people ask</h2>
                    <div className="mt-10 border-t border-ink">
                        {faqs.map((f) => (
                            <details key={f.q} className="group border-b border-line py-5">
                                <summary className="flex cursor-pointer items-center justify-between gap-6 font-medium text-lg">
                                    {f.q}
                                    <span className="text-accent text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
                                </summary>
                                <p className="mt-3 text-muted leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Final call */}
                <section className="bg-accent text-white">
                    <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                        <h2 className="font-serif text-4xl font-semibold tracking-tight max-w-xl">
                            Your next desk is a minute away.
                        </h2>
                        <Link
                            href="/signup"
                            className="self-start bg-white text-accent-dark hover:bg-paper px-8 py-4 rounded-md font-semibold transition-colors"
                        >
                            Create a free account
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="border-t border-line">
                <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-muted">
                    <span className="font-serif text-lg font-semibold text-ink">Yorune</span>
                    <div className="flex gap-6">
                        <Link href="/login" className="hover:text-ink">Log in</Link>
                        <Link href="/signup" className="hover:text-ink">Sign up</Link>
                    </div>
                    <span>&copy; 2026 Yorune</span>
                </div>
            </footer>
        </div>
    );
}