let board = [
  ['', '', ''], 
  ['', '', ''], 
  ['', '', '']
];
let players = ['X', 'O'];
let currentPlayer;
let available = [];
let winner;

function setup() {
  createCanvas(400, 400);    
  currentPlayer = random(players);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      available.push([i, j]);
    }
  }
}

function nextTurn() {
  let index = random(floor(available.length));
  let spot = available.splice(index, 1)[0];
  let i = spot[0];
  let j = spot[1];
  board[i][j] = currentPlayer;
  currentPlayer = currentPlayer == players[0] ? players[1] : players[0];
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

  if (winner == null && available.length == 0) {
    return 'Tie';
  } else {
    return winner;
  }
}

function draw() {
  background(255);

  let w = width / 3;
  let h = height / 3;

  strokeWeight(4);
  for (let i = 1; i < 3; i++) {
    line(0, i * h, width, i * h);
  }
  for (let j = 1; j < 3; j++) {
    line(j * w, 0, j * w, height);
  }

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      // x and y are centers of each block
      let x = w * j + w / 2;
      let y = h * i + h / 2;
      let offset = w / 4;
      let spot = board[i][j];
      if (spot == players[0]) {      
        line(x - offset, y - offset, x + offset, y + offset);
        line(x + offset, y - offset, x - offset, y + offset);
      } else if (spot == players[1]) {        
        noFill();
        ellipse(x, y, w - offset);
      }
    }
  }

  let result = checkWinner();
  if (result != null) {
    console.log(result);
    noLoop();
  } else {
    nextTurn();
  }
}
