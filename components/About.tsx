'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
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
      id="about"
      className="relative mx-auto w-full max-w-6xl px-6 py-20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="mb-8 text-center font-mono text-3xl sm:text-4xl text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.45)]">
        About Me
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Profile */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.995 }}
          transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
          className="group rounded-2xl bg-gradient-to-r from-emerald-400/50 via-fuchsia-400/50 to-cyan-400/50 p-[2px] shadow-[0_0_24px_rgba(0,255,200,0.25)]"
        >
          <div className="rounded-2xl bg-black p-6 ring-1 ring-emerald-400/25 transition-shadow group-hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]">
            <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full ring-2 ring-emerald-400/60">
              <Image src="/rr.jpg" alt="Ritu Raj Choudhary" fill priority sizes="192px" className="object-cover" />
            </div>
            <p className="mt-4 text-center font-mono text-emerald-200">Ritu Raj Choudhary</p>
          </div>
        </motion.div>

        {/* Card 2: Bio */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.995 }}
          transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
          className="group rounded-2xl bg-gradient-to-r from-cyan-400/50 via-emerald-400/50 to-fuchsia-400/50 p-[2px] shadow-[0_0_24px_rgba(0,255,200,0.25)]"
        >
          <div className="rounded-2xl bg-black p-6 ring-1 ring-emerald-400/25 transition-shadow group-hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]">
            <p className="text-emerald-50/90">
              I am an AI/ML developer passionate about building intelligent, secure, and beautifully
              crafted web experiences. I enjoy solving complex problems and turning ideas into real,
              impactful products.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-emerald-200/90">
              <li>Deep learning and computer vision</li>
              <li>Strong grasp of data structures and algorithms</li>
              <li>Web security and performance minded</li>
              <li>Clean, readable code; adaptable and self-driven</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}


