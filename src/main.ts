import './style.css'
import { initGame } from "./initGame.ts";
import { availableColors, board } from "./config.ts";
import { pieces } from "./pieces.ts";

export type Color = (typeof availableColors)[number]
export type Row = Array<null | Color>;
export type Piece = number[][]
const getEmptyRow = () => Array.from({ length: board.columns }, () => null);
const initBoard: Row[] = Array.from({ length: board.rows }, getEmptyRow)

const game = {
  activeColor: getRandomColor(),
  activeRowIndex: 0,
  activeColIndex: 0,
  linesCount: 0,
  settledBlocks: initBoard,
  currentPiece: getRandomPiece()
}

function getRandomArrayMember<T>(arr: readonly T[]) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex]
}

function getRandomColor() {
  return getRandomArrayMember(availableColors);
}
function getRandomPiece() {
  return pieces.find(p => p.name === 'L')?.rotations[0];
}

function getNewPiece() {
  game.activeColor = getRandomColor()
  game.activeColIndex = 0
  game.activeRowIndex = 0
  game.currentPiece = getRandomPiece()
}


function renderBoard() {
  const rows = document.querySelectorAll('#board > div')

  // iterate through rows and set color for each block active
  for (let rowIndex = 0; rowIndex < board.rows; rowIndex++) {
    const cols = rows[rowIndex].children

    for (let colIndex = 0; colIndex < board.columns; colIndex++) {
      function isCellActive() {
        if (!game.currentPiece) return false
        if (rowIndex < game.activeRowIndex) return false

        const pieceRow = game.currentPiece[rowIndex - game.activeRowIndex]
        return pieceRow?.[colIndex - game.activeColIndex]
      }

      if (isCellActive()) {
        cols[colIndex].setAttribute('style', `background:${game.activeColor}`)
      }
    }
  }

}

function run() {
  initGame()
  getNewPiece()
  renderBoard()
}

run()
