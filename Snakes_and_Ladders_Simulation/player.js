class Player {
  constructor() {
    this.spot = 0;
    this.color = color(random(255), random(255), random(255));
  }

  show(tiles) {
    let current = tiles[this.spot];
    let center = current.getCenter();
    fill(this.color);
    stroke(0);
    strokeWeight(1);
    ellipse(center[0], center[1], 32);
  }

  roll() {
    roll = floor(random(1, 7));
    currentRolls++;
  }

  checkStatus() {
    let snakesDone = false;
    let laddersDone = false;

    for (let i = 0; i < totalSnakes; i++) {
      if (this.spot == snakeStart[i]) {
        this.spot = snakeEnd[i];
        snakesDone = true;
        break;
      }
    }

    if (!snakesDone) {
      for (let i = 0; i < totalLadders; i++) {
        if (this.spot == ladderStart[i]) {
          this.spot = ladderEnd[i];
          laddersDone = true;
          break;
        }
      }
    }

    if (!snakesDone && !laddersDone) {
      if (this.spot + roll < 100) {
        this.spot += roll;
      }
    }

    roll = 0;
  }
}
