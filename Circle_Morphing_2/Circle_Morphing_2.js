let cirPath = [];
let spacing = 2;

function polarToCartesian(radius, angle) {
  return createVector(radius * cos(angle), radius * sin(angle));
}

function setup() {
  createCanvas(600, 600);

  angleMode(DEGREES);
  let radius = 200;
  for (let angle = 0; angle < 360; angle += spacing) {
    let cv = polarToCartesian(radius, angle);
    cv.active = true;
    if (angle % 120 == 0) {
      cv.fixed = true;
    }
    cirPath.push(cv);
  }
}

function draw() {
  background(220);

  translate(width / 2, height / 2);
  rotate(30);

  stroke(0);
  strokeWeight(2);
  noFill();

  beginShape();
  for (let i = 0; i < cirPath.length; i++) {
    let v = cirPath[i];
    if (v.active) {
      vertex(v.x, v.y);
    }
  }
  endShape();

  let activeList = [];
  for (let i = 0; i < cirPath.length; i++) {
    let v = cirPath[i];
    if (v.active && !v.fixed) {
      activeList.push(v);
    }
  }

  let index = 0; //floor(random(activeList.length));
  let v = activeList[index];
  if (v) {
    v.active = false;
  }
}
