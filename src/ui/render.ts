import type { GameState, Position } from "../core/types";

export function render(board: HTMLElement, state: GameState, cursor: Position): void {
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