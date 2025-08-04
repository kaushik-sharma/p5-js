let cirPath = [];
let triPath = [];
let spacing = 10;
let theta = 0;

function polarToCartesian(radius, angle) {
  return createVector(radius * cos(angle), radius * sin(angle));
}

function setup() {
  createCanvas(400, 400);

  angleMode(DEGREES);
  let radius = 100;
  let startA = 0;
  let endA = 120;
  let start = polarToCartesian(radius, startA);
  let end = polarToCartesian(radius, endA);
  for (let angle = startA; angle < 360; angle += spacing) {
    let cv = polarToCartesian(radius, angle);
    cirPath.push(cv);
    let amt = (angle % 120) / (endA - startA);
    let tv = p5.Vector.lerp(start, end, amt);
    triPath.push(tv);

    if ((angle + spacing) % 120 === 0) {
      startA += 120;
      endA += 120;
      start = polarToCartesian(radius, startA);
      end = polarToCartesian(radius, endA);
    }
  }
}

function draw() {
  background(220);

  translate(width / 2, height / 2);
  rotate(30);
  stroke(0);
  strokeWeight(4);
  noFill();
  let amt = (sin(theta) + 1) / 2;
  theta += 5;

  beginShape();
  for (let i = 0; i < cirPath.length; i++) {
    let cv = cirPath[i];
    let tv = triPath[i];
    let x = lerp(cv.x, tv.x, amt);
    let y = lerp(cv.y, tv.y, amt);
    vertex(x, y);
  }
  endShape(CLOSE);
}