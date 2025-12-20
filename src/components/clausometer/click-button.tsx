'use client';

import { useState } from 'react';

import { Button } from '@/registry/new-york-v4/ui/button';

interface ClickButtonProps {
    onOptimisticUpdate?: () => void;
}

export function ClickButton({ onOptimisticUpdate }: ClickButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleClick = async () => {
        setIsLoading(true);
        setError(null);

        // Optimistic update
        onOptimisticUpdate?.();

        try {
            const response = await fetch('/api/click', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || 'Failed to increment spirit count');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
            console.error('Error clicking button:', err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='flex flex-col items-center gap-2'>
            <Button
                onClick={handleClick}
                disabled={isLoading}
                size='lg'
                className='h-20 w-64 text-2xl font-bold bg-gradient-to-br from-red-600 via-green-600 to-red-600 hover:from-red-700 hover:via-green-700 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95'
            >
                {isLoading ? (
                    <span className='flex items-center gap-2'>
                        <span className='animate-spin'>🎄</span>
                        Loading...
                    </span>
                ) : (
                    '🎄 Add Spirit! 🎅'
                )}
            </Button>
            {error && <p className='text-sm text-destructive'>{error}</p>}
        </div>
    );
}

