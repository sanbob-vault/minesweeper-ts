
import type { GameState, Cell, Position } from './types';

import { shuffle } from './utils';


const ROWS = 12;
const COLS = 12;
const MINES = 20


export function createGame(): GameState {
    const board = Array.from({ length: ROWS }, () =>
        Array.from({ length: COLS }, (): Cell => ({
            type: "blank",
            status: "closed",
            adjacentMines: 0,
        })),
    );
    return { board, status: "idle" };
}

function getNeighbors({ row, col }: Position): Position[] {
    const result: Position[] = [];
    for (let r = row - 1; r <= row + 1; r++) {
        for (let c = col - 1; c <= col + 1; c++) {
            const inside = r >= 0 && r < ROWS && c >= 0 && c < COLS;
            if (inside && (r !== row || c !== col)) result.push({ row: r, col: c });
        }
    }
    return result;
}

function placeMines(board: Cell[][], safe: Position): void {
    const positions: Position[] = [];
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if (row !== safe.row || col !== safe.col) positions.push({ row, col });
        }
    }
    for (const pos of shuffle(positions).slice(0, MINES)) {
        board[pos.row][pos.col].type = "mine";
        for (const n of getNeighbors(pos)) board[n.row][n.col].adjacentMines++;
    }
}

function revealArea(board: Cell[][], start: Position): void {
    const stack = [start];
    while (stack.length > 0) {
        const pos = stack.pop()!;
        const cell = board[pos.row][pos.col];
        if (cell.status !== "closed") continue;
        cell.status = "opened";
        if (cell.adjacentMines === 0) stack.push(...getNeighbors(pos));
    }
}

export function openCell(state: GameState, pos: Position): void {
    if (state.status === "won" || state.status === "lost") return;
    const cell = state.board[pos.row][pos.col];
    if (cell.status !== "closed") return;

    if (state.status === "idle") {
        placeMines(state.board, pos);
        state.status = "playing";
    }

    if (cell.type === "mine") {
        cell.status = "opened";
        state.status = "lost";
        return;
    }

    revealArea(state.board, pos);

    const won = state.board.every((row) =>
        row.every((c) => c.type === "mine" || c.status === "opened"),
    );
    if (won) state.status = "won";
}

export function toggleFlag(state: GameState, pos: Position): void {

    if (state.status === "won" || state.status === "lost") return;
    const cell = state.board[pos.row][pos.col];
    if (cell.status === "opened") return;

    cell.status = cell.status === "flagged" ? "closed" : "flagged";
}