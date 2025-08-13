'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import CodeParticles from './CodeParticles';

type HeroProps = {
    name?: string;
    title?: string;
    showParticles?: boolean;
};

export default function Hero({
    name = 'Ritu Raj Choudhary',
    title = 'AI/ML Developer',
    showParticles = true,
}: HeroProps) {
    const full = useMemo(() => `${name} — ${title}`.trim(), [name, title]);
    const [typed, setTyped] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        let i = 0;
        const id = setInterval(() => {
            setTyped(full.slice(0, i + 1));
            i += 1;
            if (i >= full.length) {
                clearInterval(id);
                setTimeout(() => setDone(true), 250);
            }
        }, 55);
        return () => clearInterval(id);
    }, [full]);

    return (
        <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#060a07] px-6">
            {showParticles && <CodeParticles density={110} />}

            <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
                <h1 className="caret font-mono text-[#00FF00] drop-shadow-[0_0_18px_rgba(0,255,0,.45)] text-4xl sm:text-6xl md:text-7xl tracking-tight">
                    {typed}
                </h1>

                <motion.p
                    className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-emerald-200/90"
                    initial={{ opacity: 0, y: 8 }}
                    animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.6 }}
                >
                    Building intelligent, elegant experiences with code and curiosity.
                </motion.p>

                <motion.div
                    className="mt-10 flex justify-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                >
                    <a
                        href="#projects"
                        className="relative inline-flex items-center justify-center rounded-md border border-emerald-400/50 bg-black px-7 py-3 font-medium text-emerald-300 shadow-[0_0_18px_rgba(0,255,0,0.18)] transition duration-300 hover:text-emerald-100 hover:shadow-[0_0_38px_rgba(0,255,0,0.55)] focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-black"
                    >
                        View My Work
                    </a>
                </motion.div>
            </div>

            <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        </section>
    );
}


