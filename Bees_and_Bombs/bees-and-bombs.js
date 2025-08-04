let angle = 0;
let w = 30;
let maxAngle;
let maxDist;

function setup() {
  createCanvas(600, 600, WEBGL);
  maxAngle = atan(cos(QUARTER_PI));
  maxDist = dist(0, 0, 200, 200);
  ortho(-500, 500, 500, -500, 0, 1000);
}

function draw() {
  background(255);

  rotateX(-maxAngle);
  rotateY(-QUARTER_PI);

  for (let z = 0; z < height; z += w) {
    for (let x = 0; x < width; x += w) {
      let distance = dist(x, z, 0.5 * width, 0.5 * height);
      let offset = map(distance, 0, maxDist, -PI, PI);
      let h = floor(map(sin(angle + offset), -1, 1, 100, 400));
      push();
      translate(x - 0.5 * width, 0, z - 0.5 * height);
      normalMaterial();
      box(w, h, w);
      pop();
    }
  }

  angle -= 0.05;
}
