
import type { Position } from "./types";

export interface MineEvents {
    "mine.start": undefined;
    "mine.step": Position;
    "mine.end": { result: "won" | "lost" };
}


export function emit<K extends keyof MineEvents>(
    type: K,
    detail?: MineEvents[K]
) {
    document.dispatchEvent(new CustomEvent(type, { detail }));
}

export function on<K extends keyof MineEvents>(
    type: K,
    handler: (detail: MineEvents[K]) => void
) {
    document.addEventListener(type, (e) => handler((e as CustomEvent<MineEvents[K]>).detail));
}
