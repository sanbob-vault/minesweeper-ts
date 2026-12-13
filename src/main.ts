import "./styles/style.css";

import type { Position, GameConfig } from "./core/types";

import { createGame, openCell, toggleFlag } from "./core/game";
import { render, getPosition, type View } from "./ui/render";
import { on } from "./core/events";


const ROWS = 12;
const COLS = 12;
const MINES = 20;


function init(): void {
    const board = document.querySelector<HTMLElement>("[data-board]")!;
    const statusText = document.querySelector<HTMLElement>("[data-message]")!;
    const restart = document.querySelector<HTMLButtonElement>("[data-restart]")!;

    const config: GameConfig = { rows: ROWS, cols: COLS, mines: MINES };

    let state = createGame(config);
    let cursor: Position = { row: 0, col: 0 };

    const view: View = { board, message: statusText };

    function update(): void {
        render(view, state, cursor);
    }

    function handleMouse(event: MouseEvent, action: typeof openCell): void {
        const pos = getPosition(event.target);
        if (!pos) return;
        cursor = pos;
        action(state, cursor);
        update();
    }

    board.addEventListener("click", (e) => handleMouse(e, openCell));
    board.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        handleMouse(e, toggleFlag);
    });

    document.addEventListener("keydown", (e) => {
        if (e.target instanceof HTMLButtonElement) return;

        switch (e.key) {
            case "ArrowUp":
                cursor.row = Math.max(cursor.row - 1, 0);
                break;
            case "ArrowDown":
                cursor.row = Math.min(cursor.row + 1, config.rows - 1);
                break;
            case "ArrowLeft":
                cursor.col = Math.max(cursor.col - 1, 0);
                break;
            case "ArrowRight":
                cursor.col = Math.min(cursor.col + 1, config.cols - 1);
                break;
            case " ":
            case "Enter":
                if (e.ctrlKey) toggleFlag(state, cursor);
                else openCell(state, cursor);
                break;
            default:
                return;
        }
        e.preventDefault();
        update();
    });

    restart.addEventListener("click", () => {
        state = createGame(config);
        restart.blur();
        update();
    });

    // Шаги и время игры
    let startTime: number = 0;
    let steps: number = 0;

    on("mine.start", () => {
        startTime = Date.now();
        steps = 0;
    });

    on("mine.step", (_position) => {
        steps++;
    });

    on("mine.end", (detail) => {
        const seconds = Math.round((Date.now() - startTime) / 1000);
        console.log(`Игра окончена: ${detail} за ${seconds} с`)
    });

    update();
}

init();
