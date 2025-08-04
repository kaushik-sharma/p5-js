let w;
let h;
let board = [
  ['', '', ''], 
  ['', '', ''], 
  ['', '', '']
];
let ai = 'X';
let human = 'O';
let currentPlayer;
let winner;

function setup() {
  createCanvas(400, 400);
  w = width / 3;
  h = height / 3;
  currentPlayer = ai;
  bestMove();
}

function checkWinner() {
  winner = null;

  // Horizontal
  for (let i = 0; i < 3; i++) {
    if (board[i][0] == board[i][1] & board[i][1] == board[i][2] & board[i][0] != '') {
      winner = board[i][0];
    }
  }

  // Vertical
  for (let j = 0; j < 3; j++) {
    if (board[0][j] == board[1][j] & board[1][j] == board[2][j] & board[0][j] != '') {
      winner = board[0][j];
    }
  }

  // Diagonals
  if (board[0][0] == board[1][1] & board[1][1] == board[2][2] & board[0][0] != '') {
    winner = board[0][0];
  }
  if (board[2][0] == board[1][1] & board[1][1] == board[0][2] & board[2][0] != '') {
    winner = board[2][0];
  }

  let openSpots = false;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] == '') {
        openSpots = true;
        break;
      }
    }
    if (openSpots) {
      break;
    }
  }

  if (winner == null & !openSpots) {
    return 'Tie';
  } else {
    return winner;
  }
}

function mousePressed() {
  if (currentPlayer == human) {
    let i = floor(mouseY / h);
    let j = floor(mouseX / w);
    if (board[i][j] == '') {
      board[i][j] = human;
      currentPlayer = ai;
      bestMove();
    }
  }
}

function bestMove() {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] == '') {
        board[i][j] = ai;
        let score = minimax(board, 0, false);
        board[i][j] = '';
        if (score > bestScore) {
          bestScore = score;
          move = {i, j};
        }
      }
    }
  }
  board[move.i][move.j] = ai;
  currentPlayer = human;
}

let scores = { 
  X: 
1, 
  O: 
-1, 
  Tie: 
0 };

function minimax(board, depth, isMaximizing) {
  let result = checkWinner();
  if (result != null) {
    return scores[result];
  }

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] == '') {
          board[i][j] = ai;
          let score = minimax(board, depth + 1, false);
          board[i][j] = '';
          bestScore = max(score, bestScore);
        }
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] == '') {
          board[i][j] = human;
          let score = minimax(board, depth + 1, true);
          board[i][j] = '';
          bestScore = min(score, bestScore);
        }
      }
    }
    return bestScore;
  }
}

function draw() {
  background(255);

  strokeWeight(4);
  for (let i = 1; i < 3; i++) {
    line(0, i * h, width, i * h);
  }
  for (let j = 1; j < 3; j++) {
    line(j * w, 0, j * w, height);
  }

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let x = w * j + w / 2;
      let y = h * i + h / 2;
      let offset = w / 4;
      let spot = board[i][j];
      if (spot == ai) {      
        line(x - offset, y - offset, x + offset, y + offset);
        line(x + offset, y - offset, x - offset, y + offset);
      } else if (spot == human) {        
        noFill();
        ellipse(x, y, w - offset);
      }
    }
  }

  let result = checkWinner();
  if (result != null) {
    console.log(result);
    noLoop();
  }
}
