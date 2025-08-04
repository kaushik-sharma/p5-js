var angle = 0;
var rate = 1;
var ampA = 200;
var ampB = 200;
var offSet = 90;
var speedA = 1;
var speedB = 4.3;
var x;
var y;
var r;
var b;

function setup() {
  createCanvas(400, 400);
  background(0);
  angleMode(DEGREES);
}

function draw() {
  background(0, 1);
  translate(width / 2, height / 2);
  x = ampA * sin(speedA * angle + offSet);
  y = ampB * cos(speedB * angle);
  r = map(sin(angle), -1, 1, 0, 255);
  b = map(cos(angle), -1, 1, 0, 255);
  fill(r, 50, b);
  noStroke();
  ellipse(x, y, 25, 25);
  angle = angle + rate;
  speedA = map(sin(angle), -1, 1, 0.1, 2);
  speedB = map(cos(angle), -1, 1, 0.1, 2);
}