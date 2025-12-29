import './style.css'

console.log('Tetris game initialized')

export const board = {
  rows: 10, columns: 6, color: 'blue'
} as const

export const availableColors = ['red', 'green', 'brown', 'orange', 'purple', 'blue'] as const

function buildRow() {
  // create row container
  const row = document.createElement('div')
  row.className = 'flex'

  // add columns
  for (let colIndex = 0; colIndex < board.columns; colIndex++) {
    const col = document.createElement('div')
    col.className = 'w-5 h-5 bg-gray-300 m-[0.5px]'
    row.appendChild(col)
  }

  // add row to document
  document.querySelector('#board')?.append(row)
}

function initGame() {
  for (let rowIndex = 0; rowIndex < board.rows; rowIndex++) {
    buildRow()
  }
}

function run() {
  initGame()
}

run()
