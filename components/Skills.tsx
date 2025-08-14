'use client';

import { motion } from 'framer-motion';
import {
	SiTypescript,
	SiNextdotjs,
	SiTailwindcss,
	SiReact,
	SiNodedotjs,
	SiPytorch,
	SiPython,
	SiGit,
	SiGithub,
	SiMongodb,
	SiMysql,
	SiFramer,
	SiHtml5,
	SiCss3,
	SiJavascript,
} from 'react-icons/si';

type Skill = { name: string; Icon: React.ComponentType<{ size?: number }>; };

const skills: Skill[] = [
	{ name: 'TypeScript', Icon: SiTypescript },
	{ name: 'JavaScript', Icon: SiJavascript },
	{ name: 'React', Icon: SiReact },
	{ name: 'Next.js', Icon: SiNextdotjs },
	{ name: 'Tailwind CSS', Icon: SiTailwindcss },
	{ name: 'Framer Motion', Icon: SiFramer },
	{ name: 'Node.js', Icon: SiNodedotjs },
	{ name: 'Python', Icon: SiPython },
	{ name: 'PyTorch', Icon: SiPytorch },
	{ name: 'MongoDB', Icon: SiMongodb },
	{ name: 'MySQL', Icon: SiMysql },
	{ name: 'Git', Icon: SiGit },
	{ name: 'GitHub', Icon: SiGithub },
	{ name: 'HTML5', Icon: SiHtml5 },
	{ name: 'CSS3', Icon: SiCss3 },
];

const container = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { 
			duration: 0.6,
			staggerChildren: 0.07, 
			delayChildren: 0.1 
		},
	},
};

const item = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

export default function Skills() {
	return (
		<motion.section
			id="skills"
			className="mx-auto w-full max-w-6xl px-6 py-20"
			variants={container}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
		>
			<h2 className="mb-8 text-center font-mono text-3xl sm:text-4xl text-[#00FF00] drop-shadow-[0_0_14px_rgba(0,255,0,.45)]">
				Skills
			</h2>
			<motion.div
				variants={container}
				className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
			>
				{skills.map(({ name, Icon }) => (
					<motion.div
						key={name}
						variants={item}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.995 }}
						transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
						className="group rounded-2xl bg-gradient-to-r from-emerald-400/50 via-cyan-400/50 to-fuchsia-400/50 p-[2px] shadow-[0_0_16px_rgba(0,255,200,0.2)]"
					>
						<div className="rounded-2xl bg-black p-4 text-center ring-1 ring-emerald-400/25 transition-shadow group-hover:shadow-[0_0_24px_rgba(0,255,0,0.55)]">
							<div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-md border border-emerald-400/40 bg-emerald-400/10 text-emerald-300">
								<Icon size={22} />
							</div>
							<p className="font-mono text-sm text-emerald-100">{name}</p>
						</div>
					</motion.div>
				))}
			</motion.div>
		</motion.section>
	);
}


