'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

export function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'mesajul nu a putut fi trimis');
            }

            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error: any) {
            console.error('Error submitting form:', error);
            setStatus('error');
            setErrorMessage(error.message || 'ceva nu a funcționat. te rugăm să încerci din nou.');
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-10"
        >
            <div>
                <label htmlFor="name" className="block text-sm lowercase tracking-wider mb-4 text-[var(--muted)] font-semibold">
                    nume
                </label>
                <input
                    type="text"
                    id="name"
                    required
                    placeholder="cum te cheamă"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="field"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-sm lowercase tracking-wider mb-4 text-[var(--muted)] font-semibold">
                    email
                </label>
                <input
                    type="email"
                    id="email"
                    required
                    placeholder="adresa ta de email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="field"
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-sm lowercase tracking-wider mb-4 text-[var(--muted)] font-semibold">
                    mesaj
                </label>
                <textarea
                    id="message"
                    required
                    placeholder="spune-mi ce ai în cap"
                    rows={7}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field"
                />
            </div>

            <div className="pt-2">
                <button
                    type="submit"
                    disabled={status === 'loading' || status === 'success'}
                    className="group relative w-full overflow-hidden rounded-full px-8 py-4 font-display text-lg lowercase font-semibold tracking-tight text-[#120C22] transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                    <span
                        aria-hidden
                        className="absolute inset-0 rounded-full"
                        style={{
                            background:
                                'linear-gradient(110deg, #C9AEFF 0%, #AC8CFF 45%, #8A4AF3 100%)',
                        }}
                    />
                    <span
                        aria-hidden
                        className="absolute inset-0 -translate-x-full transition-transform duration-[900ms] ease-out group-hover:translate-x-full group-disabled:translate-x-full"
                        style={{
                            background:
                                'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.55) 50%, transparent 80%)',
                        }}
                    />
                    <span className="relative z-10">
                        {status === 'loading' ? 'se trimite...' : status === 'success' ? 'mesaj trimis!' : 'trimite'}
                    </span>
                </button>
            </div>

            {status === 'success' && (
                <p className="text-base text-green-500 text-center font-medium">
                    îți mulțumim! revenim cu un răspuns în cel mult o zi.
                </p>
            )}

            {status === 'error' && (
                <p className="text-base text-red-500 text-center font-medium">
                    {errorMessage}
                </p>
            )}
        </motion.form>
    );
}
