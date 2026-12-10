
export type CellType = "blank" | "mine";
export type CellStatus = "closed" | "opened" | "flagged";

export interface Cell {
    type: CellType;
    status: CellStatus;
    adjacentMines: number;
}


export interface Position {
    row: number;
    col: number;
}


export interface GameConfig {
    rows: number;
    cols: number;
    mines: number;
}
export type GameStatus = "idle" | "playing" | "won" | "lost";

export interface GameState {
    config: GameConfig;
    board: Cell[][];
    status: GameStatus;
}