
import type { GameState, Cell, Position } from './types';

import { shuffle } from './utils';


const ROWS = 12;
const COLS = 12;
const MINES = 20


export function createGame(): GameState {

    const emptyCells = ROWS * COLS - MINES;

    const unshuffledBoard: boolean[] = [
        ...Array(MINES).fill(true),
        ...Array(emptyCells).fill(false)
    ]
    const flatMines = shuffle(unshuffledBoard);

    const board: Cell[][] = [];

    for (let row = 0; row < ROWS; row++) {
        const start = row * COLS;
        const rowSlice = flatMines.slice(start, start + COLS);

        const boardRow: Cell[] = rowSlice.map(
            (isMine) => ({
                type: isMine ? "mine" : "blank",
                status: "closed",
                adjacentMines: null
            })
        );

        board.push(boardRow);
    }

    return {
        board,
        status: "idle"
    };
}