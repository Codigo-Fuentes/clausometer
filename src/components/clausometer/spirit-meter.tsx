'use client';

import { useEffect, useRef, useState } from 'react';

import { createClient } from '@/lib/supabase/client';
import {
    calculateLevel,
    getProgressPercentage,
    hasLeveledUp
} from '@/lib/spirit-utils';

import { Progress } from '@/registry/new-york-v4/ui/progress';

interface SpiritMeterProps {
    onLevelUp?: (newLevel: number) => void;
    optimisticIncrement?: number;
}

export function SpiritMeter({
    onLevelUp,
    optimisticIncrement = 0
}: SpiritMeterProps) {
    const [count, setCount] = useState<number>(0);
    const [level, setLevel] = useState<number>(0);
    const previousCountRef = useRef<number>(0);

    useEffect(() => {
        const supabase = createClient();

        // Get initial count
        const fetchInitialCount = async () => {
            const { data, error } = await supabase
                .from('spirit_meter')
                .select('count')
                .eq('id', 1)
                .single();

            if (!error && data) {
                const initialCount = data.count;
                const initialLevel = calculateLevel(initialCount);
                setCount(initialCount);
                setLevel(initialLevel);
                previousCountRef.current = initialCount;
            }
        };

        fetchInitialCount();

        // Subscribe to real-time updates
        const channel = supabase
            .channel('spirit-meter-changes')
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'spirit_meter',
                    filter: 'id=eq.1'
                },
                (payload) => {
                    const newCount = (payload.new as { count: number }).count;
                    const newLevel = calculateLevel(newCount);
                    const oldCount = previousCountRef.current;

                    setCount(newCount);
                    setLevel(newLevel);
                    previousCountRef.current = newCount;

                    // Check for level up
                    if (hasLeveledUp(oldCount, newCount) && onLevelUp) {
                        onLevelUp(newLevel);
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [onLevelUp]);

    // Handle optimistic updates - immediately increment when button is clicked
    useEffect(() => {
        if (optimisticIncrement > 0) {
            setCount((prevCount) => {
                const newCount = prevCount + 1;
                const newLevel = calculateLevel(newCount);
                const oldLevel = calculateLevel(prevCount);

                setLevel(newLevel);

                // Check for level up
                if (newLevel > oldLevel && onLevelUp) {
                    onLevelUp(newLevel);
                }

                return newCount;
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [optimisticIncrement]);

    const progressPercentage = getProgressPercentage(count);
    const pointsToNextLevel =
        level >= 10 ? 0 : (level + 1) * 1000 - count;

    return (
        <div className='flex flex-col items-center gap-6 w-full max-w-2xl'>
            <div className='text-center'>
                <h2 className='text-4xl font-bold mb-2'>Christmas Spirit Level</h2>
                <div className='text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-green-600 to-red-600'>
                    {level}
                </div>
                <p className='text-xl text-muted-foreground mt-2'>
                    {count.toLocaleString()} / 10,000 spirit points
                </p>
            </div>

            <div className='w-full space-y-2'>
                <div className='flex justify-between text-sm text-muted-foreground'>
                    <span>Progress to Level {Math.min(level + 1, 10)}</span>
                    {pointsToNextLevel > 0 && (
                        <span>{pointsToNextLevel} points remaining</span>
                    )}
                    {pointsToNextLevel === 0 && level >= 10 && (
                        <span>Max Level Reached!</span>
                    )}
                </div>
                <Progress value={progressPercentage} className='h-4' />
            </div>
        </div>
    );
}

