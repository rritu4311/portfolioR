'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';

const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-emerald-400/10 bg-black/70 backdrop-blur supports-[backdrop-filter]:bg-black/50">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <a href="#home" className="font-mono text-xl font-semibold text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.5)]">Ritu Raj</a>

                <nav className="hidden gap-6 text-sm md:flex">
                    {links.map((l) => (
                        <a key={l.href} href={l.href} className="font-mono text-emerald-200/90 hover:text-white transition-colors">
                            {l.label}
                        </a>
                    ))}
                </nav>

                <button aria-label="Open menu" className="md:hidden text-emerald-200" onClick={() => setOpen(true)}>
                    <HiOutlineMenuAlt3 size={26} />
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                        className="fixed inset-y-0 right-0 z-50 w-72 bg-black/95 shadow-[0_0_30px_rgba(0,255,0,0.25)]"
                    >
                        <div className="flex items-center justify-between px-4 py-3 border-b border-emerald-400/10">
                            <span className="font-mono text-[#00FF00]">Menu</span>
                            <button aria-label="Close menu" className="text-emerald-200" onClick={() => setOpen(false)}>
                                <HiX size={26} />
                            </button>
                        </div>
                        <nav className="flex flex-col gap-2 p-4">
                            {links.map((l) => (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-md px-3 py-2 font-mono text-emerald-200 hover:bg-emerald-400/10 hover:text-white"
                                >
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                    </motion.aside>
                )}
            </AnimatePresence>
        </header>
    );
}


