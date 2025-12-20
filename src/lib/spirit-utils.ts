const POINTS_PER_LEVEL = 1000;
const MAX_LEVEL = 10;

/**
 * Calculate the current level based on spirit count
 * @param count - Current spirit count
 * @returns Level from 0 to 10
 */
export function calculateLevel(count: number): number {
    const level = Math.floor(count / POINTS_PER_LEVEL);
    return Math.min(level, MAX_LEVEL);
}

/**
 * Get progress within the current level (0-1000)
 * @param count - Current spirit count
 * @returns Progress from 0 to 1000 within current level
 */
export function getProgressToNextLevel(count: number): number {
    const currentLevel = calculateLevel(count);
    const pointsInCurrentLevel = count - currentLevel * POINTS_PER_LEVEL;
    return pointsInCurrentLevel;
}

/**
 * Get progress percentage for progress bar (0-100%)
 * @param count - Current spirit count
 * @returns Percentage from 0 to 100
 */
export function getProgressPercentage(count: number): number {
    const progress = getProgressToNextLevel(count);
    return (progress / POINTS_PER_LEVEL) * 100;
}

/**
 * Check if a level up occurred between two counts
 * @param oldCount - Previous spirit count
 * @param newCount - New spirit count
 * @returns true if level increased
 */
export function hasLeveledUp(oldCount: number, newCount: number): boolean {
    const oldLevel = calculateLevel(oldCount);
    const newLevel = calculateLevel(newCount);
    return newLevel > oldLevel;
}

/**
 * Get the points needed to reach the next level
 * @param count - Current spirit count
 * @returns Points needed for next level, or 0 if at max level
 */
export function getPointsToNextLevel(count: number): number {
    const currentLevel = calculateLevel(count);
    if (currentLevel >= MAX_LEVEL) {
        return 0;
    }
    const nextLevelPoints = (currentLevel + 1) * POINTS_PER_LEVEL;
    return nextLevelPoints - count;
}

/**
 * Get the emoji for a specific level
 * @param level - Current level (0-10)
 * @returns Emoji string for that level
 */
export function getLevelEmoji(level: number): string {
    const emojis: Record<number, string> = {
        0: '❄️',
        1: '🌨️',
        2: '⛄',
        3: '🎁',
        4: '🕯️',
        5: '🎄',
        6: '🎅',
        7: '🦌',
        8: '🌟',
        9: '✨',
        10: '🎉'
    };
    return emojis[level] || '❄️';
}
