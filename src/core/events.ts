
import type { Position } from "./types";

export interface MineEvents {
    "mine.start": undefined;
    "mine.step": Position;
    "mine.end": { result: "won" | "lost" };
}


export function emit<K extends keyof MineEvents>(
    type: K,
    ...args: MineEvents[K] extends undefined ? [] : [detail: MineEvents[K]]
): void {
    document.dispatchEvent(new CustomEvent(type, { detail: args[0] }));
}

export function on<K extends keyof MineEvents>(
    type: K,
    handler: (detail: MineEvents[K]) => void
): () => void {

    const listener = (e: Event) => handler((e as CustomEvent<MineEvents[K]>).detail)
    document.addEventListener(type, listener);

    // функция для отписки
    return () => document.removeEventListener(type, listener);
}
