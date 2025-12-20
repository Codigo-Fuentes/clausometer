'use client';

import { useEffect } from 'react';

import confetti from 'canvas-confetti';

interface LevelUpAnimationProps {
    trigger: number;
}

export function LevelUpAnimation({ trigger }: LevelUpAnimationProps) {
    useEffect(() => {
        if (trigger > 0) {
            // Christmas-themed confetti (red, green, gold)
            const duration = 3000;
            const end = Date.now() + duration;

            const colors = ['#FF0000', '#00FF00', '#FFD700', '#FFA500', '#FFFFFF'];

            (function frame() {
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            })();

            // Burst from center
            setTimeout(() => {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: colors
                });
            }, 250);
        }
    }, [trigger]);

    return null;
}

