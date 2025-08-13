'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const formData = new FormData(e.currentTarget);
    // Placeholder submit: simulate sending
    await new Promise((r) => setTimeout(r, 900));
    console.log('Contact form data:', Object.fromEntries(formData.entries()));
    setStatus('sent');
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-3xl px-6 py-20">
      <h2 className="mb-8 text-center font-mono text-3xl sm:text-4xl text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.45)]">
        Contact
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl bg-gradient-to-r from-emerald-400/50 via-fuchsia-400/50 to-cyan-400/50 p-[2px] shadow-[0_0_28px_rgba(0,255,200,0.25)]"
      >
        <form onSubmit={onSubmit} className="rounded-2xl bg-black p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-mono text-emerald-200">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition
                focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-mono text-emerald-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition
                focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="mb-1 block text-sm font-mono text-emerald-200">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-md border border-emerald-400/30 bg-transparent px-3 py-2 text-emerald-100 outline-none transition
              focus:border-emerald-400 focus:shadow-[0_0_18px_rgba(0,255,0,0.45)]"
              placeholder="Tell me about your project..."
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={status !== 'idle'}
              className="relative inline-flex items-center justify-center rounded-md border border-emerald-400/50 bg-black px-6 py-2.5 font-medium text-emerald-300
              shadow-[0_0_16px_rgba(0,255,0,0.18)] transition duration-300 hover:text-emerald-100 hover:shadow-[0_0_30px_rgba(0,255,0,0.55)] disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent!' : 'Send Message'}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}


