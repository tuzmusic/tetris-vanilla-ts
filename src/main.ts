import './style.css'
import { initGame } from "./initGame.ts";
import { availableColors } from "./config.ts";
import { getRandomColor, getRandomPiece, initBoard } from "./utils/getRandom.ts";
import { renderBoard } from "./renderBoard.ts";

export type Color = (typeof availableColors)[number]
export type Row = Array<null | Color>;
export type Piece = number[][]

export const game = {
  activeColor: getRandomColor(),
  activeRowIndex: 0,
  activeColIndex: 0,
  linesCount: 0,
  settledBlocks: initBoard,
  currentPiece: getRandomPiece()
}

function getNewPiece() {
  game.activeColor = getRandomColor()
  game.activeColIndex = 0
  game.activeRowIndex = 0
  game.currentPiece = getRandomPiece()
}


function run() {
  initGame()
  getNewPiece()
  renderBoard()
}

run()
