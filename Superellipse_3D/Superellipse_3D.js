let globe;
let total = 10;

let offset = 0;

let m = 0;
let mChange = 0;

let a = 1;
let b = 1;

function supershape(theta, m, n1, n2, n3) {
  let part1 = (1 / a) * cos((theta / 4) * m);
  part1 = abs(part1);
  part1 = pow(part1, n2);

  let part2 = (1 / b) * sin((theta / 4) * m);
  part2 = abs(part2);
  part2 = pow(part2, n3);

  let part3 = part1 + part2;
  part3 = pow(part3, 1 / n1);

  let r = 1 / part3;

  return r;
}

function setup() {
  createCanvas(600, 600, WEBGL);
  colorMode(HSB);
  globe = new Array((total + 1) * (total + 1));
}

function draw() {
  m = map(sin(mChange), -1, 1, 0, 7);
  mChange += 0.05;

  rotateX(mChange);

  background(0);
  noStroke();

  let r = 200;  
  for (let i = 0; i < total + 1; i++) {
    let lat = map(i, 0, total, -HALF_PI, HALF_PI);
    let r1 = supershape(lat, m, 0.2, 1.7, 1.7);    
    for (let j = 0; j < total + 1; j++) {
      let lon = map(j, 0, total, -PI, PI);
      let r2 = supershape(lon, m, 0.2, 1.7, 1.7);      
      let x = r * r2 * cos(lon) * r1 * cos(lat);
      let y = r * r2 * sin(lon) * r1 * cos(lat);
      let z = r * r1 * sin(lat);
      let index = i + j * (total + 1);
      globe[index] = createVector(x, y, z);
    }
  }

  offset += 5;
  for (let i = 0; i < total; i++) {    
    let hu = map(i, 0, total, 0, 255 * 6);
    fill((hu + offset) % 255, 255, 255);
    beginShape(TRIANGLE_STRIP);
    for (let j = 0; j < total + 1; j++) {  
      let index1 = i + j * (total + 1);
      let v1 = globe[index1];
      vertex(v1.x, v1.y, v1.z);
      let index2 = (i + 1) + j * (total + 1);
      let v2 = globe[index2];
      vertex(v2.x, v2.y, v2.z);
    }
    endShape();
  }
}