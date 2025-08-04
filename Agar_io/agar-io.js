let blob;
let foods = [];
let zoom = 1;

function setup() {
  createCanvas(600, 600);

  blob = new Blob(createVector(0, 0), 64);

  for (let i = 0; i < 200; i++) {
    let x = random(-width, width * 2);
    let y = random(-height, height * 2);
    foods[i] = new Food(createVector(x, y), 16);
  }
}

function draw() {
  background(200, 255, 0);

  translate(0.5 * width, 0.5 * height);
  let newZoom = 64 / blob.radius;
  zoom = lerp(zoom, newZoom, 0.1);
  scale(zoom);
  translate(-blob.pos.x, -blob.pos.y);

  blob.update();
  blob.show();

  for (let i = foods.length - 1; i >= 0; i--) {
    foods[i].showFood();
    if (blob.eats(foods[i])) {
      foods.splice(i, 1);
    }
  }

  console.log(foods.length);
}
