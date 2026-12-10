import "./styles/style.css";

import type { Position } from "./core/types";

import { createGame, openCell, toggleFlag } from "./core/game";
import { render } from "./ui/render";


function init(): void {
    const board = document.querySelector<HTMLElement>("[data-board]")!;
    const statusText = document.querySelector<HTMLElement>("[data-message]")!;
    const restart = document.querySelector<HTMLButtonElement>("[data-restart]")!;

    let state = createGame();
    let cursor: Position = { row: 0, col: 0 };

    const messages = { idle: "Сделайте ход", playing: "Игра идет", won: "Победа!", lost: "Поражение" };

    function update(): void {
        render(board, state, cursor);
        statusText.textContent = `${messages[state.status]}. Мин: 20`;
    }

    function handleMouse(event: MouseEvent, action: typeof openCell): void {
        const el = (event.target as HTMLElement).closest<HTMLElement>("[data-row]");;
        if (!el) return;
        cursor = { row: Number(el.dataset.row), col: Number(el.dataset.col) };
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
                cursor.row = Math.min(cursor.row + 1, 11);
                break;
            case "ArrowLeft":
                cursor.col = Math.max(cursor.col - 1, 0);
                break;
            case "ArrowRight":
                cursor.col = Math.min(cursor.col + 1, 11);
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
        state = createGame();
        restart.blur();
        update();
    });

    update();
}

init();
