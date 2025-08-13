'use client';

import { useEffect, useRef } from 'react';

export default function MatrixBackground() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d', { alpha: true })!;
        let animationId = 0;

        const deviceRatio = Math.min(window.devicePixelRatio || 1, 2);

        const state = {
            width: 0,
            height: 0,
            fontSize: 14,
            columns: 0 as number,
            drops: [] as number[],
            lastTime: 0,
        };

        const resize = () => {
            const { innerWidth, innerHeight } = window;
            state.width = innerWidth;
            state.height = innerHeight;

            // Slightly larger font on small screens to reduce column count
            state.fontSize = innerWidth < 480 ? 16 : innerWidth < 768 ? 14 : 12;

            canvas.style.width = `${state.width}px`;
            canvas.style.height = `${state.height}px`;
            canvas.width = Math.floor(state.width * deviceRatio);
            canvas.height = Math.floor(state.height * deviceRatio);
            ctx.setTransform(deviceRatio, 0, 0, deviceRatio, 0, 0);

            ctx.font = `${state.fontSize}px var(--font-fira-code), monospace`;
            state.columns = Math.ceil(state.width / state.fontSize);
            state.drops = Array.from({ length: state.columns }, () => Math.floor(Math.random() * 20));
        };

        resize();
        const onResize = () => resize();
        window.addEventListener('resize', onResize);

        const glyphs = 'アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

        const step = (time: number) => {
            // Limit to ~30 FPS for battery friendliness
            if (time - state.lastTime < 33) {
                animationId = requestAnimationFrame(step);
                return;
            }
            state.lastTime = time;

            // Faint translucent overlay to create trails
            ctx.fillStyle = 'rgba(3, 7, 5, 0.08)';
            ctx.fillRect(0, 0, state.width, state.height);

            ctx.fillStyle = '#00FF00';
            ctx.globalAlpha = 0.18; // keep subtle for readability

            for (let i = 0; i < state.columns; i++) {
                const text = glyphs[Math.floor(Math.random() * glyphs.length)];
                const x = i * state.fontSize;
                const y = state.drops[i] * state.fontSize;
                ctx.fillText(text, x, y);

                if (y > state.height && Math.random() > 0.975) {
                    state.drops[i] = 0;
                }
                state.drops[i] += 1;
            }

            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(step);
        };

        animationId = requestAnimationFrame(step);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full pointer-events-none" />;
}


