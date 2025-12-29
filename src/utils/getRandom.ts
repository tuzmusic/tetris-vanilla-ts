import { pieces } from "../pieces.ts";
import { availableColors, board } from "../config.ts";
import type { Row } from "../main.ts";

const getEmptyRow = () => Array.from({ length: board.columns }, () => null);
export const initBoard: Row[] = Array.from({ length: board.rows }, getEmptyRow)

function getRandomArrayMember<T>(arr: readonly T[]) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex]
}

export function getRandomColor() {
  return getRandomArrayMember(availableColors);
}

export function getRandomPiece() {
  return pieces.find(p => p.name === 'L')?.rotations[0];
}
