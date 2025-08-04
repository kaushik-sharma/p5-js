class Tile {
  constructor(x, y, wh, index, next, c) {
    this.x = x;
    this.y = y;
    this.wh = wh;
    this.index = index;
    this.next = next;
    if (this.index % 2 == 0) this.c = color(c);
    else this.c = color(red(c), green(c), blue(c), 127);
  }

  getCenter() {
    let cx = this.x + this.wh / 2;
    let cy = this.y + this.wh / 2;
    return [cx, cy];
  }

  show() {
    fill(this.c);
    stroke(0);
    rect(this.x, this.y, this.wh, this.wh);

    fill(0);
    noStroke();
    textSize(this.wh / 4);
    textAlign(CORNER, CORNER);
    text(this.index + 1, this.x + 1, this.y + 1, this.wh, this.wh);
  }
}
