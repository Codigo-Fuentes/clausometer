import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
    const cookieStore = await cookies();

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        );
                    } catch {
                        // The `setAll` method was called from a Server Component.
                        // This can be ignored if you have middleware refreshing
                        // user sessions.
                    }
                }
            }
        }
    );
}

export interface SpiritMeterRow {
    id: number;
    count: number;
    updated_at: string;
}

export interface IncrementResult {
    new_count: number;
    new_level: number;
}

/**
 * Get the current spirit count from the database
 */
export async function getSpiritCount(): Promise<number> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('spirit_meter')
        .select('count')
        .eq('id', 1)
        .single();

    if (error) {
        throw new Error(`Failed to get spirit count: ${error.message}`);
    }

    return data.count;
}

/**
 * Atomically increment the spirit count using the RPC function
 */
export async function incrementSpiritCount(): Promise<IncrementResult> {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc('increment_spirit_count');

    if (error) {
        throw new Error(`Failed to increment spirit count: ${error.message}`);
    }

    if (!data || data.length === 0) {
        throw new Error('RPC function returned no data');
    }

    return data[0] as IncrementResult;
}

