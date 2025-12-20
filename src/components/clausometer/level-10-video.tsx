'use client';

import { useEffect, useRef, useState } from 'react';

interface Level10VideoProps {
    isVisible: boolean;
    onClose?: () => void;
}

export function Level10Video({ isVisible, onClose }: Level10VideoProps) {
    const [hasPlayed, setHasPlayed] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (isVisible && videoRef.current && !hasPlayed) {
            videoRef.current.play().catch((error) => {
                console.error('Error playing video:', error);
            });
            setHasPlayed(true);
        }
    }, [isVisible, hasPlayed]);

    const handleClose = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }
        onClose?.();
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm' onClick={handleClose}>
            <div className='relative w-full max-w-4xl p-4' onClick={(e) => e.stopPropagation()}>
                <button
                    onClick={handleClose}
                    className='absolute -top-4 -right-4 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-gray-200 transition-colors'
                    aria-label='Close video'
                >
                    ×
                </button>
                <video
                    ref={videoRef}
                    className='w-full rounded-lg shadow-2xl'
                    controls
                    autoPlay
                    loop={false}
                    playsInline
                >
                    <source src='/hhjs.mp4' type='video/mp4' />
                    <p className='text-white text-center p-8'>
                        Your browser doesn't support video playback.
                    </p>
                </video>
                <p className='text-white text-center mt-4 text-lg'>
                    🎉 Congratulations! You've reached Level 10! 🎉
                </p>
            </div>
        </div>
    );
}

