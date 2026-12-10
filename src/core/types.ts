
export type CellStatus = "closed" | "opened" | "flagged";
export type GameStatus = "idle" | "playing" | "won" | "lost";

export interface Cell {
    isMine: boolean;
    adjacentMines: number; // считается один раз при расстановке мин
    status: CellStatus;
}

export interface Position {
    row: number;
    col: number;
}

export interface GameState {
    board: Cell[][];
    status: GameStatus;
}