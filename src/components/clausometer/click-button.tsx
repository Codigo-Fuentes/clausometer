'use client';

import { Button } from '@/registry/new-york-v4/ui/button';

interface ClickButtonProps {
    onOptimisticUpdate?: () => void;
}

export function ClickButton({ onOptimisticUpdate }: ClickButtonProps) {
    const handleClick = () => {
        // Optimistic update - happens immediately
        onOptimisticUpdate?.();

        // Fire API call in background (fire and forget)
        fetch('/api/click', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        }).catch((err) => {
            // Silently handle errors - Realtime will sync the correct value
            console.error('Error incrementing count:', err);
        });
    };

    return (
        <Button
            onClick={handleClick}
            size='lg'
            className='h-20 w-64 text-2xl font-bold bg-gradient-to-br from-red-600 via-green-600 to-red-600 hover:from-red-700 hover:via-green-700 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95'
        >
            🎄 Add Spirit! 🎅
        </Button>
    );
}

