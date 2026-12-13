
import type { GameState, Cell, Position, GameConfig } from './types';

import { shuffle } from './utils';
import { emit } from "./events";


export function createGame(config: GameConfig): GameState {
    const board = Array.from({ length: config.rows }, () =>
        Array.from({ length: config.cols }, (): Cell => ({
            type: "blank",
            status: "closed",
            adjacentMines: 0,
        })),
    );
    return { config, board, status: "idle" };
}

function getNeighbors({ rows, cols }: GameConfig, { row, col }: Position): Position[] {
    const result: Position[] = [];
    for (let r = row - 1; r <= row + 1; r++) {
        for (let c = col - 1; c <= col + 1; c++) {
            const inside = r >= 0 && r < rows && c >= 0 && c < cols;
            if (inside && (r !== row || c !== col)) result.push({ row: r, col: c });
        }
    }
    return result;
}

function placeMines({ board, config }: GameState, safe: Position): void {
    const positions: Position[] = [];
    for (let row = 0; row < config.rows; row++) {
        for (let col = 0; col < config.cols; col++) {
            if (row !== safe.row || col !== safe.col) positions.push({ row, col });
        }
    }
    for (const pos of shuffle(positions).slice(0, config.mines)) {
        board[pos.row][pos.col].type = "mine";
        for (const n of getNeighbors(config, pos)) board[n.row][n.col].adjacentMines++;
    }
}

function revealArea({ board, config }: GameState, start: Position): void {
    const stack = [start];
    while (stack.length > 0) {
        const pos = stack.pop()!;
        const cell = board[pos.row][pos.col];
        if (cell.status !== "closed") continue;
        cell.status = "opened";
        if (cell.adjacentMines === 0) stack.push(...getNeighbors(config, pos));
    }
}

export function openCell(state: GameState, pos: Position): void {
    if (state.status === "won" || state.status === "lost") return;
    const cell = state.board[pos.row][pos.col];
    if (cell.status !== "closed") return;

    if (state.status === "idle") {
        placeMines(state, pos);
        state.status = "playing";
        emit("mine.start");
    }

    if (cell.type === "mine") {
        cell.status = "opened";
        state.status = "lost";
    } else {
        revealArea(state, pos);
        const won = state.board.every((row) =>
            row.every((c) => c.type === "mine" || c.status === "opened"),
        );
        if (won) state.status = "won";
    }

    emit("mine.step", pos);

    if (state.status === "won" || state.status === "lost") {
        emit("mine.end", state.status);
    }
}

export function toggleFlag(state: GameState, pos: Position): void {

    if (state.status === "won" || state.status === "lost") return;
    const cell = state.board[pos.row][pos.col];
    if (cell.status === "opened") return;

    cell.status = cell.status === "flagged" ? "closed" : "flagged";
}