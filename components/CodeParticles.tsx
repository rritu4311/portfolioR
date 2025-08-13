'use client';

import { useEffect, useRef } from 'react';

export default function CodeParticles({ density = 100 }: { density?: number }) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;
        let animationId = 0;

        const resize = () => {
            const { clientWidth, clientHeight } = canvas;
            canvas.width = clientWidth;
            canvas.height = clientHeight;
        };
        resize();
        const onResize = () => resize();
        window.addEventListener('resize', onResize);

        const particles = Array.from({ length: density }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.6 + 0.4,
            s: Math.random() * 0.6 + 0.2,
            a: Math.random() * 0.5 + 0.3,
        }));

        const step = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00FF00';
            for (const p of particles) {
                p.y += p.s;
                p.x += Math.sin(p.y * 0.02) * 0.3;
                if (p.y > canvas.height) p.y = -5;
                ctx.globalAlpha = p.a;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(step);
        };
        animationId = requestAnimationFrame(step);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', onResize);
        };
    }, [density]);

    return (
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-25" />
    );
}


