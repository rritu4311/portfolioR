'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
};

const projects: Project[] = [
  {
    title: 'Skin Disease AI Diagnosis',
    description:
      'AI-powered image analysis to classify dermatological conditions with high precision.',
    image: '/projects/p1.svg',
    tech: ['Next.js', 'TypeScript', 'PyTorch', 'FastAPI'],
  },
  {
    title: 'Security CTF Toolkit',
    description:
      'A suite of utilities for cryptography, steganography, and network forensics challenges.',
    image: '/projects/p2.svg',
    tech: ['Node.js', 'Tailwind', 'Framer Motion'],
  },
  {
    title: 'Realtime Portfolio',
    description:
      'Personal site with realtime animations and playful hacker aesthetic.',
    image: '/projects/p3.svg',
    tech: ['Next.js', 'Tailwind', 'Vercel'],
  },
];

function TechBadge({ label }: { label: string }) {
  return (
    <span className="rounded border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-xs font-mono text-emerald-200">
      {label}
    </span>
  );
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      id="projects"
      className="mx-auto w-full max-w-6xl px-6 py-20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="mb-8 text-center font-mono text-3xl sm:text-4xl text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.45)]">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.article
            key={p.title}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.995 }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="group rounded-2xl bg-gradient-to-r from-emerald-400/50 via-cyan-400/50 to-fuchsia-400/50 p-[2px] shadow-[0_0_24px_rgba(0,255,200,0.2)]"
          >
            <div className="rounded-2xl bg-black p-4 ring-1 ring-emerald-400/25 transition-shadow group-hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]">
              <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-emerald-400/30 transition-shadow group-hover:shadow-[0_0_24px_rgba(0,255,0,0.45)]">
                <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="font-mono text-lg text-emerald-100">{p.title}</h3>
              <p className="mt-1 text-sm text-emerald-200/90">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}


