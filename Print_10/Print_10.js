var x = 0;
var y = 0;
var spacing = 10;

function setup() {
  createCanvas(500, 500);
  background(255);
}

function draw() {
  stroke(random(255), random(255), random(255));
  if (random(1) < 0.5)
    line(x, y, x + spacing, y + spacing);
  else
    line(x, y + spacing, x + spacing, y);
  x += spacing;
  if (x > width) {
    x = 0;
    y += spacing;
  }
}