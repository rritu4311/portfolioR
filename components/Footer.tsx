'use client';

import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa6';

const socials = [
	{ href: 'https://github.com/rritu4311', label: 'GitHub', Icon: FaGithub },
	{ href: 'https://www.linkedin.com/in/rrchoudhary993/', label: 'LinkedIn', Icon: FaLinkedin },
	{ href: 'mailto:rrajchoudhary994@gmail.com', label: 'Email', Icon: FaEnvelope },
	{ href: 'tel:+919905029993', label: 'Phone', Icon: FaPhone },
];

export default function Footer() {
	return (
		<footer className="mt-20 bg-gradient-to-t from-black to-[rgba(0,255,0,0.12)]">
			<div className="mx-auto max-w-6xl px-6 py-10">
				<div className="flex items-center justify-center gap-5">
					{socials.map(({ href, label, Icon }) => (
						<a
							key={label}
							href={href}
							target={label === 'Phone' ? '_self' : '_blank'}
							rel={label === 'Phone' ? '' : 'noreferrer noopener'}
							aria-label={label}
							className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/40 bg-black/40 text-[#00FF00]
							shadow-[0_0_16px_rgba(0,255,0,0.18)] transition-transform duration-200 hover:scale-110 hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]"
						>
							<Icon size={20} />
						</a>
					))}
				</div>
				<div className="mt-6 text-center">
					<p className="text-sm text-emerald-200/80">© {new Date().getFullYear()} Ritu Raj Choudhary</p>
					<p className="mt-2 text-xs text-emerald-300/60">+91-9905029993 • rrajchoudhary994@gmail.com</p>
				</div>
			</div>
		</footer>
	);
}


