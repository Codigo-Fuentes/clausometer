import { NextResponse } from 'next/server';

import { incrementSpiritCount } from '@/lib/supabase/server';

export async function POST() {
    try {
        const result = await incrementSpiritCount();

        return NextResponse.json({
            success: true,
            count: result.new_count,
            level: result.new_level
        });
    } catch (error) {
        console.error('Error incrementing spirit count:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}

