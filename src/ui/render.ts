import type { GameState, Position, GameStatus } from "../core/types";


const messages: Record<GameStatus, string> = {
    idle: "Сделайте ход",
    playing: "Игра идет",
    won: "Победа!",
    lost: "Поражение",
};

export interface View {
    board: HTMLElement;
    message: HTMLElement;
}

export function render(view: View, state: GameState, cursor: Position): void {
    renderBoard(view.board, state, cursor);
    view.message.textContent = `${messages[state.status]}. Мин: ${state.config.mines}`;
}

export function getPosition(target: EventTarget | null): Position | null {
    if (!(target instanceof Element)) return null;
    const el = target.closest<HTMLElement>("[data-row]");
    if (!el) return null;
    return { row: Number(el.dataset.row), col: Number(el.dataset.col) };
}

function renderBoard(board: HTMLElement, state: GameState, cursor: Position): void {
    board.style.setProperty("--cols", String(state.config.cols));

    board.replaceChildren();

    state.board.forEach((cells, row) => {
        cells.forEach((cell, col) => {
            const el = document.createElement("div");
            el.dataset.row = String(row);
            el.dataset.col = String(col);

            if (state.status === "lost" && cell.type === "mine") {
                el.textContent = "💣";
            } else if (cell.status === "flagged") {
                el.textContent = "🚩";
            } else if (cell.status === "opened" && cell.adjacentMines > 0) {
                el.textContent = String(cell.adjacentMines);
            }

            el.dataset.status = cell.status;
            if (row === cursor.row && col === cursor.col) el.dataset.cursor = "";
            board.append(el);
        });
    });
}