let tiles = [];
let player;
let roll = 0;

let snakeStart = [];
let snakeEnd = [];
let ladderStart = [];
let ladderEnd = [];
let totalSnakes = 10;
let totalLadders = 10;

let currentRolls = 0;
let totalRolls = 0;
let gamesPlayed = 0;
let averageRolls = 0;

let gamesPlayedP;
let averageRollsP;

function setSnakes() {
  snakeStart[0] = 21;
  snakeEnd[0] = 1;

  snakeStart[1] = 35;
  snakeEnd[1] = 6;

  snakeStart[2] = 41;
  snakeEnd[2] = 39;

  snakeStart[3] = 76;
  snakeEnd[3] = 27;

  snakeStart[4] = 67;
  snakeEnd[4] = 48;

  snakeStart[5] = 80;
  snakeEnd[5] = 61;

  snakeStart[6] = 97;
  snakeEnd[6] = 62;

  snakeStart[7] = 95;
  snakeEnd[7] = 83;

  snakeStart[8] = 85;
  snakeEnd[8] = 73;

  snakeStart[9] = 93;
  snakeEnd[9] = 70;
}

function drawSnakes() {
  for (let i = 0; i < totalSnakes; i++) {
    let myCenter = tiles[snakeStart[i]].getCenter();
    let nextCenter = tiles[snakeEnd[i]].getCenter();
    stroke(0, 255, 0);
    strokeWeight(5);
    line(myCenter[0], myCenter[1], nextCenter[0], nextCenter[1]);
  }
}

function setLadders() {
  ladderStart[0] = 5;
  ladderEnd[0] = 15;

  ladderStart[1] = 17;
  ladderEnd[1] = 42;

  ladderStart[2] = 20;
  ladderEnd[2] = 38;

  ladderStart[3] = 9;
  ladderEnd[3] = 60;

  ladderStart[4] = 29;
  ladderEnd[4] = 50;

  ladderStart[5] = 56;
  ladderEnd[5] = 64;

  ladderStart[6] = 47;
  ladderEnd[6] = 66;

  ladderStart[7] = 68;
  ladderEnd[7] = 86;

  ladderStart[8] = 77;
  ladderEnd[8] = 99;

  ladderStart[9] = 89;
  ladderEnd[9] = 91;
}

function drawLadders() {
  for (let i = 0; i < totalLadders; i++) {
    let myCenter = tiles[ladderStart[i]].getCenter();
    let nextCenter = tiles[ladderEnd[i]].getCenter();
    stroke(200, 100, 0);
    strokeWeight(5);
    line(myCenter[0], myCenter[1], nextCenter[0], nextCenter[1]);
  }
}

function setup() {
  createCanvas(600, 600);

  gamesPlayedP = createP('');
  gamesPlayedP.position(width + 50, 20);
  averageRollsP = createP('');
  averageRollsP.position(width + 50, 60);

  let cols = 10;
  let rows = 10;
  let res = width / cols;

  let x = 0;
  let y = (rows - 1) * res;
  let dir = 1;
  let c = color(random(255), random(255), random(255));

  for (let i = 0; i < cols * rows; i++) {
    let tile = new Tile(x, y, res, i, i + 1, c);
    tiles.push(tile);
    x += res * dir;
    if (x >= width || x <= -res) {
      dir *= -1;
      x += res * dir;
      y -= res;
    }
  }

  player = new Player();

  setSnakes();
  setLadders();
}

function draw() {
  background(255);

  for (let tile of tiles) {
    tile.show();
  }

  drawSnakes();
  drawLadders();

  player.show(tiles);
  player.roll();
  player.checkStatus();

  if (player.spot == tiles.length - 1) {
    totalRolls += currentRolls;
    currentRolls = 0;
    gamesPlayed++;
    averageRolls = round(totalRolls / gamesPlayed);
    player.spot = 0;
  }

  gamesPlayedP.html('Games Played: ' + gamesPlayed);
  averageRollsP.html('Average Rolls: ' + averageRolls);
}
