'use client';

import { useEffect, useRef, useState } from 'react';

export type HackerTypingProps = {
    text: string;
    typingSpeedMs?: number;
    startDelayMs?: number;
    className?: string;
    showCursor?: boolean;
};

/**
 * HackerTyping
 * - Types the provided text character by character
 * - Shows a blinking cursor at the end using the global `.caret` utility
 * - Uses Fira Code via `font-mono` and hacker green color by default
 */
export default function HackerTyping({
    text,
    typingSpeedMs = 55,
    startDelayMs = 0,
    className = '',
    showCursor = true,
}: HackerTypingProps) {
    const [typed, setTyped] = useState<string>('');
    const timerRef = useRef<number | null>(null);
    const delayRef = useRef<number | null>(null);

    useEffect(() => {
        // Reset when text changes
        setTyped('');

        delayRef.current = window.setTimeout(() => {
            let index = 0;
            timerRef.current = window.setInterval(() => {
                setTyped(text.slice(0, index + 1));
                index += 1;
                if (index >= text.length && timerRef.current) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                }
            }, Math.max(typingSpeedMs, 10));
        }, Math.max(startDelayMs, 0));

        return () => {
            if (timerRef.current) window.clearInterval(timerRef.current);
            if (delayRef.current) window.clearTimeout(delayRef.current);
        };
    }, [text, typingSpeedMs, startDelayMs]);

    return (
        <span
            className={`font-mono text-[#00FF00] ${showCursor ? 'caret' : ''} ${className}`}
            aria-label={text}
        >
            {typed}
        </span>
    );
}


