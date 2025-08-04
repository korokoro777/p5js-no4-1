let chair;

function preload() {
  chair = loadModel('chair.obj',true);
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
}
function draw() {
  background(200);
  scale(0.9);
  rotateX(frameCount * 0.01);
  rotateY(frameCount * 0.01);
  normalMaterial();
  model(chair);
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}