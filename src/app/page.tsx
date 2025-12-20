'use client';

import { useState } from 'react';

import { ClickButton } from '@/components/clausometer/click-button';
import { LevelUpAnimation } from '@/components/clausometer/level-up-animation';
import { SpiritMeter } from '@/components/clausometer/spirit-meter';

export default function Page() {
    const [levelUpTrigger, setLevelUpTrigger] = useState(0);
    const [optimisticIncrement, setOptimisticIncrement] = useState(0);

    const handleLevelUp = (newLevel: number) => {
        setLevelUpTrigger((prev) => prev + 1);
    };

    const handleOptimisticClick = () => {
        setOptimisticIncrement((prev) => prev + 1);
    };

    return (
        <main className='flex min-h-screen flex-col items-center justify-center gap-12 p-8'>
            <div className='flex flex-col items-center gap-4'>
                <h1 className='text-6xl font-bold text-center bg-gradient-to-r from-red-600 via-green-600 to-red-600 text-transparent bg-clip-text'>
                    🎅 Clausometer 🎄
                </h1>
                <p className='text-xl text-muted-foreground text-center max-w-md'>
                    Click to add your Christmas spirit! Help reach the maximum level of 10,000
                    points.
                </p>
            </div>

            <SpiritMeter
                onLevelUp={handleLevelUp}
                optimisticIncrement={optimisticIncrement}
            />

            <ClickButton onOptimisticUpdate={handleOptimisticClick} />

            <LevelUpAnimation trigger={levelUpTrigger} />
        </main>
    );
}
