var Engine = Matter.Engine, 
  World = Matter.World, 
  Events = Matter.Events, 
  Bodies = Matter.Bodies;

var engine;
var world;
var particles = [];
var plinkos = [];  
var bounds = [];
var cols = 11;
var rows = 10;

function newParticle() {
  var p = new Particle(300, 0, 10);
  particles.push(p);
}

function setup() {
  createCanvas(605, 700);

  colorMode(HSB);

  engine = Engine.create();
  world = engine.world;
  world.gravity.y = 2;

  function collision(events) {
    var pairs = events.pairs;
    for (var i = 0; i < pairs.length; i++) {
      var bodyA = pairs[i].bodyA;
      var bodyB = pairs[i].bodyB;
      console.log(bodyA.label, bodyB.label);
    }
  }

  Events.on(engine, 'collisionStart', collision);

  newParticle();

  var spacing = width / cols;
  for (var j = 0; j < rows; j++) {
    if (j % 2 != 0) {
      cols = 10;
    } else cols = 11;
    for (var i = 0; i < cols; i++) {
      var x = spacing * 0.5 + i * spacing;
      if (j % 2 != 0) {
        x+= spacing * 0.5;
      }
      var y = spacing + j * spacing;
      var p = new Plinko(x, y, 4);
      plinkos.push(p);
    }
  }

  var b = new Boundary(width / 2, height + 50, width, 100);
  bounds.push(b);

  for (var i = 0; i < cols + 2; i++) {
    var x = i * spacing;
    var h = 100;
    var w = 10;
    var y = height - h / 2;
    var b = new Boundary(x, y, w, h);
    bounds.push(b);
  }
}

function draw() {
  background(0);

  if (frameCount % 60 == 0) {
    newParticle();
  }

  Engine.update(engine);

  for (var i = 0; i < particles.length; i++) {
    particles[i].show();
    if (particles[i].isOffScreen()) {
      World.remove(world, particles[i].body);
      particles.splice(i, 1);
      i--;
    }
  }

  for (var i = 0; i < plinkos.length; i++) {
    plinkos[i].show();
  }

  for (var i = 0; i < bounds.length; i++) {
    bounds[i].show();
  }
}