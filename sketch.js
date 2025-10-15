let x, y, d, r, g, b, xDir, yDir, speed; 

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width/2;
  y = height/2;
  d = 60;


  xDir = random(-1,1);
  yDir = random(-1,1);

  speed = 25;
  
  r = 68;
  g = 70;
  b = 219;
  
}

function draw() {
background(116,68,219,86);

r = random(10,255);
g = random(10,255);
b = random(10,255);

fill (r,g,b);
noStroke();
circle(x,y,d);

if ((x > width)||(x < 0))
{
  xDir = -xDir;
}
if ((y > height)||(y < 0))
{
  yDir = -yDir;
}

x += xDir*speed;
y += yDir*speed;
}

