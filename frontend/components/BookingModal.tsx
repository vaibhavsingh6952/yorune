'use client';

import { useEffect, useState } from 'react';
import { fetchWithAuth } from '@/lib/api';

interface Resource {
    id: number;
    name: string;
    location: string;
}

interface BookingModalProps {
    resource: Resource;
    onClose: () => void;
    onSuccess: () => void;
}

const inputClass =
    'w-full bg-white border border-line rounded-md px-3.5 py-2.5 text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent';

export default function BookingModal({ resource, onClose, onSuccess }: BookingModalProps) {
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (endTime <= startTime) {
            setError('The end time has to be after the start time.');
            return;
        }

        setLoading(true);

        try {
            const formattedStart = `${startTime}:00Z`;
            const formattedEnd = `${endTime}:00Z`;

            await fetchWithAuth('/bookings/pessimistic', {
                method: 'POST',
                body: JSON.stringify({
                    resourceId: resource.id,
                    startTime: formattedStart,
                    endTime: formattedEnd,
                }),
            });

            onSuccess();
            onClose();
        } catch (err: unknown) {
            setError(
                err instanceof Error && err.message
                    ? err.message
                    : 'Booking failed. That slot may already be taken.',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-ink/50 flex items-center justify-center p-4 z-50"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
        >
            <div
                className="bg-paper border border-line w-full max-w-md p-7 rounded-lg shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="booking-title" className="font-serif text-2xl font-semibold">
                    Book {resource.name}
                </h2>
                <p className="text-muted text-sm mt-1 mb-6">{resource.location}</p>

                {error && (
                    <p role="alert" className="mb-5 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-sm text-red-800">
                        {error}
                    </p>
                )}

                <form onSubmit={handleBooking} className="space-y-5">
                    <div>
                        <label htmlFor="start" className="block text-sm font-medium mb-1.5">Start</label>
                        <input
                            id="start"
                            type="datetime-local"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="end" className="block text-sm font-medium mb-1.5">End</label>
                        <input
                            id="end"
                            type="datetime-local"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 border border-line hover:border-ink text-ink py-2.5 rounded-md font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-accent hover:bg-accent-dark text-white py-2.5 rounded-md font-medium transition-colors disabled:opacity-60"
                        >
                            {loading ? 'Reserving...' : 'Confirm booking'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}