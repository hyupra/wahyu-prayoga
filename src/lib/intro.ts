export const INTRO_KEY = "wp-intro-seen";
export const INTRO_MS = 1400;

/** True when the preloader already played in this browser session. */
export function introSeen(): boolean {
    if (typeof window === "undefined") return false;
    try {
        return window.sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
        return false;
    }
}

/** Seconds the hero/navbar should wait for the preloader (0 when it won't be shown). */
export function introDelay(): number {
    return introSeen() ? 0 : INTRO_MS / 1000;
}
