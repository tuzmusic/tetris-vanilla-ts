import { board } from "./config.ts";
import { game } from "./main.ts";

export function renderBoard() {
  const rows = document.querySelectorAll('#board > div')

  // iterate through rows and set color for each block active
  for (let rowIndex = 0; rowIndex < board.rows; rowIndex++) {
    const cols = rows[rowIndex].children

    for (let colIndex = 0; colIndex < board.columns; colIndex++) {
      const settledBlockColor = game.settledBlocks[rowIndex][colIndex]

      function isCellInCurrentPiece() {
        if (!game.currentPiece) return false
        if (rowIndex < game.activeRowIndex) return false

        const pieceRow = game.currentPiece[rowIndex - game.activeRowIndex]
        return pieceRow?.[colIndex - game.activeColIndex]
      }

      if (settledBlockColor || isCellInCurrentPiece()) {
        const color = settledBlockColor ?? game.activeColor;
        cols[colIndex].setAttribute('style', `background:${color}`)
      }
    }
  }

}
