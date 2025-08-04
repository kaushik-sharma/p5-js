function Particle(x, y, r) {
  this.hu = random(360);
  var options = {
  restitution: 
  0.5, 
  friction: 
  0
}

x += random(-3, 3);

this.body = Bodies.circle(x, y, r, options);
this.body.label = "Particle";
this.r = r;
World.add(world, this.body);

Particle.prototype.isOffScreen = function() {
  var x = this.body.position.x;
  return (x <= 0 || x >= width);
}

Particle.prototype.show = function() {
  fill(this.hu, 255, 255);
  noStroke();
  var pos = this.body.position;
  push();
  translate(pos.x, pos.y);
  ellipse(0, 0, this.r * 2);
  pop();
}
}