
export type CellType = "blank" | "mine";
export type CellStatus = "closed" | "opened" | "flagged";

export interface Cell {
    type: CellType;
    status: CellStatus;
    adjacentMines: number | null; // считается один раз при расстановке мин
}


export interface Position {
    row: number;
    col: number;
}


export type GameStatus = "idle" | "playing" | "won" | "lost";

export interface GameState {
    board: Cell[][];
    status: GameStatus;
}