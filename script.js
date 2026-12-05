let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let screen = 0;

let bgColor = "#9837B0";
let textColor = "white";
let buttonColor = "#FFC1A8";

function setup() {
  createCanvas(600, 400);

  // Load cute rounded Google Font (Fredoka)
  let fontLink = createElement("link");
  fontLink.attribute("rel", "stylesheet");
  fontLink.attribute(
    "href",
    "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&display=swap"
  );

  textFont("Fredoka, Comic Sans MS, cursive, sans-serif");
  allSprites.textFont = "Fredoka, Comic Sans MS, cursive, sans-serif";

  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  textSize(18);
  noStroke();

  background(bgColor);
  fill(textColor);
  text(
    "Mrreeow! You have been seeing this really cute human feeding you treats... Do they want to be friends? You usually stay hidden... but maybe it's time to change. You have decided you need to return the favor and earn this peculiar human's affection!",
    width / 2,
    height / 2 - 120,
    520,
    130
  );

  enterButton = new Sprite(240, 240);
  a1Button = new Sprite(-200, -200);
  a2Button = new Sprite(-50, -50);
  b1Button = new Sprite(-100, -100);
  b2Button = new Sprite(-150, -150);
}

function draw() {
  enterButton.w = 100;
  enterButton.h = 45;
  enterButton.collider = "k";
  enterButton.color = buttonColor;
  enterButton.text = "Enter";

  if (screen == 0) {
    showShapes();
    showCat();
  }

  if (screen == 1) {
    showFish();
    showShinies();
  }

  if (screen == 3) {
    showDandelion();
  }

  if (enterButton.mouse.presses()) {
    showScreen1();
    screen = 1;
  }

  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      showScreen2();
      screen = 2;
    } else if (a2Button.mouse.presses()) {
      showScreen5();
      screen = 5;
    }
  }

  if (screen == 2) {
    if (b1Button.mouse.presses()) {
      showScreen3();
      screen = 3;
    } else if (b2Button.mouse.presses()) {
      showScreen4();
      screen = 4;
    }
  }
}

function showScreen1() {
  background("paleturquoise");
  fill("black");
  textSize(21);
  text(
    "What should you hunt for the human?",
    width / 2,
    height / 2 - 80,
    450,
    100
  );

  enterButton.pos = { x: -100, y: -100 };

  a1Button.pos = { x: width / 2 - 110, y: height / 2 - 15 };
  a1Button.w = 85;
  a1Button.h = 45;
  a1Button.collider = "k";
  a1Button.color = buttonColor;
  a1Button.text = "Fish";

  a2Button.pos = { x: width / 2 + 110, y: height / 2 - 15 };
  a2Button.w = 85;
  a2Button.h = 45;
  a2Button.collider = "k";
  a2Button.color = buttonColor;
  a2Button.text = "Shinies";
}

function showScreen2() {
  background("palegreen");
  fill("black");
  textSize(19);
  text(
    "Awww, you underestimated how hard it was to steal a fish from the fisher! With a sigh, you move on to your next plan. Where should you look now?",
    width / 2,
    height / 2 - 80,
    470,
    150
  );

  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };

  b1Button.pos = { x: width / 2 - 65, y: height / 2 + 100 };
  b1Button.w = 90;
  b1Button.h = 50;
  b1Button.collider = "k";
  b1Button.color = buttonColor;
  b1Button.text = "Garden";

  b2Button.pos = { x: width / 2 + 65, y: height / 2 + 100 };
  b2Button.w = 90;
  b2Button.h = 50;
  b2Button.collider = "k";
  b2Button.color = buttonColor;
  b2Button.text = "Porch";
}

function showScreen3() {
  background("lavender");
  fill("black");
  textSize(19);
  text(
    "You pounce on a bright yellow dandelion and proudly drop it at the human's shoes! They giggle, scoop you up for chin scratches, and invite you inside. Best friends forever!",
    width / 2 - 45,
    height / 2 - 30,
    380,
    190
  );

  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };
}

function showScreen4() {
  background("plum");
  fill("#362415");
  textSize(19);
  text(
    "Empty-pawed, you march onto the porch and let out your biggest, most dramatic 'MRREEOW!' Turns out you were the gift all along—the human melts and brings out extra treats!",
    width / 2,
    height / 2 - 50,
    470,
    180
  );

  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };
}

function showScreen5() {
  background("lightgreen");
  fill("black");
  textSize(19);
  text(
    "Jackpot! You bat a shiny foil wrapper and a pretty pebble onto the human's doorstep. They gasp like you brought them buried treasure and pet your head. Mission accomplished!",
    width / 2,
    height / 2 - 50,
    470,
    180
  );

  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
}

function showDandelion() {
  push();
  translate(width - 95, height - 125);
  scale(1.1);

  noFill();
  strokeCap(ROUND);

  stroke("#134E24");
  strokeWeight(9);
  bezier(0, -10, 14, 30, 18, 75, 10, 118);

  stroke("#388E4A");
  strokeWeight(3.5);
  bezier(1, 0, 8, 22, 11, 40, 12, 56);
  bezier(13, 66, 14, 82, 13, 96, 10, 108);

  push();
  translate(-6, -24);
  rotate(-16);

  stroke("#D97706");
  strokeWeight(2.5);
  strokeJoin(ROUND);
  fill("#FBBF24");

  beginShape();
  let points = 34;
  for (let i = 0; i < points; i++) {
    let angle = (360 / points) * i;
    let r = i % 2 === 0 ? 44 : 35;
    let x = cos(angle) * r * 1.15;
    let y = sin(angle) * r * 0.78;
    vertex(x, y);
  }
  endShape(CLOSE);

  noFill();
  stroke("#F59E0B");
  strokeWeight(2.2);
  for (let a = 0; a < 360; a += 30) {
    line(cos(a) * 14, sin(a) * 10, cos(a) * 32, sin(a) * 22);
  }

  noStroke();
  fill("#FEF08A");
  ellipse(-10, -10, 18, 8);
  ellipse(12, -8, 16, 7);
  ellipse(-4, 4, 15, 7);
  ellipse(8, 6, 14, 6);
  ellipse(0, -2, 12, 8);

  pop();
  pop();
}

function showFish() {
  push();
  translate(115, height - 75);
  rotate(-12);
  scale(1.85);

  stroke("#B55214");
  strokeWeight(2.5);
  strokeJoin(ROUND);
  strokeCap(ROUND);

  fill("#F2A649");
  beginShape();
  vertex(-52, 4);
  bezierVertex(-54, -18, -36, -30, -16, -34);
  vertex(-2, -46);
  bezierVertex(6, -48, 12, -38, 18, -32);
  bezierVertex(24, -26, 28, -22, 34, -20);
  bezierVertex(38, -36, 46, -42, 54, -38);
  bezierVertex(62, -32, 60, -16, 62, -2);
  bezierVertex(64, 14, 60, 28, 52, 32);
  bezierVertex(44, 34, 38, 22, 32, 12);
  bezierVertex(20, 32, -8, 38, -32, 24);
  bezierVertex(-44, 18, -50, 14, -52, 4);
  endShape(CLOSE);

  line(-8, -36, -2, -24);
  line(2, -38, 6, -24);
  line(10, -34, 14, -22);

  line(34, -8, 54, -22);
  line(36, -2, 56, -4);
  line(34, 4, 52, 16);

  noFill();
  ellipse(-32, -8, 12, 12);
  fill("#B55214");
  ellipse(-32, -8, 5, 5);

  noFill();
  ellipse(-44, 8, 11, 6);

  arc(-22, 2, 18, 34, -55, 65);

  arc(-8, -10, 14, 14, -60, 80);
  arc(-8, 4, 14, 14, -60, 80);
  arc(-8, 18, 14, 14, -60, 80);

  arc(4, -14, 14, 14, -60, 80);
  arc(4, 0, 14, 14, -60, 80);
  arc(4, 14, 14, 14, -60, 80);

  arc(16, -8, 14, 14, -60, 80);
  arc(16, 6, 14, 14, -60, 80);

  noStroke();
  fill("#FFD485");
  ellipse(-24, -20, 16, 5);
  ellipse(46, -22, 6, 16);

  pop();
}

function showShinies() {
  push();
  translate(width - 115, height - 75);
  scale(1.85);

  stroke("#B55214");
  strokeWeight(2.5);
  strokeJoin(ROUND);
  strokeCap(ROUND);

  fill("#F2A649");
  quad(6, -6, 26, -38, 34, -32, 14, 0);
  quad(14, 2, 44, -20, 50, -10, 18, 10);

  drawWarmStar(30, -40, 0.14);
  drawWarmStar(48, -16, 0.12);

  fill("#F7B538");
  beginShape();
  vertex(-52, -22);
  vertex(-22, -34);
  vertex(12, -44);
  vertex(22, -12);
  vertex(30, 16);
  vertex(-6, 32);
  vertex(-40, 40);
  vertex(-36, 8);
  endShape(CLOSE);

  line(-34, -18, -18, -8);
  line(6, -30, 2, -12);
  line(-26, 24, -10, 14);

  fill("#E07A5F");
  ellipse(-10, 22, 48, 32);
  noStroke();
  fill("#F7C59F");
  ellipse(-18, 16, 16, 6);

  stroke("#2B5876");
  strokeWeight(2.5);
  fill("#5FA8D3");
  beginShape();
  vertex(24, -4);
  vertex(42, 8);
  vertex(32, 36);
  vertex(14, 36);
  vertex(10, 10);
  endShape(CLOSE);

  line(24, -4, 26, 14);
  line(10, 10, 26, 14);
  line(42, 8, 26, 14);
  line(14, 36, 26, 14);
  line(32, 36, 26, 14);

  noStroke();
  fill("#BEE9E8");
  triangle(24, -4, 42, 8, 26, 14);

  pop();
}

function drawWarmStar(x, y, s) {
  push();
  fill("#F7B538");
  stroke("#B55214");
  strokeWeight(14);
  strokeJoin(ROUND);
  translate(x, y);
  scale(s);
  quad(0, -130, 30, 0, 0, 130, -30, 0);
  quad(-130, 0, 0, -30, 130, 0, 0, 30);
  pop();
}

function drawStar(x, y, s) {
  push();
  fill("#F7AB68");
  noStroke();
  translate(x, y);
  scale(s);
  quad(0, -130, 30, 0, 0, 130, -30, 0);
  quad(-130, 0, 0, -30, 130, 0, 0, 30);
  pop();
}

function showShapes() {
  drawStar(100, 220, 0.4);
  drawStar(70, 140, 0.22);
  drawStar(50, 315, 0.22);
  drawStar(175, 370, 0.2);
}

function showCat() {
  push();
  translate(width - 125, height - 105);
  scale(1.4);
  noStroke();

  fill("#E36414");
  quad(-26, 40, -13, 40, -22, 102, -35, 102);
  rect(-32, 98, 17, 9, 2);

  quad(2, 40, 15, 40, 24, 102, 11, 102);
  rect(14, 98, 17, 9, 2);

  rect(48, 72, 12, 60);
  rect(44, 98, 17, 9, 2);

  rect(78, 72, 12, 60);
  rect(74, 98, 17, 9, 2);

  stroke("#9A3B00");
  strokeWeight(1.2);
  drawingContext.setLineDash([3, 3]);
  line(-20, 46, -28, 96);
  line(9, 46, 17, 96);
  line(48, 46, 48, 96);
  line(78, 46, 78, 96);
  drawingContext.setLineDash([]);
  noStroke();

  fill("#F77F00");
  triangle(-42, 44, 102, 44, 102, -48);
  rect(95, -62, 14, 65);

  push();
  translate(-46, -10);
  rotate(-10);
  noStroke();

  fill("#FF9F1C");
  triangle(-42, 8, -64, -44, -9, -26);
  triangle(21, -32, 64, -58, 52, 2);
  ellipse(0, 0, 112, 100);

  fill("#E91E8C");
  stroke("#D62F7E");
  strokeWeight(1.5);
  drawingContext.setLineDash([3, 3]);
  ellipse(-32, 8, 26, 26);
  ellipse(32, 1, 26, 26);
  drawingContext.setLineDash([]);
  noStroke();

  fill("#401B0B");
  ellipse(-7, -16, 9, 10);
  ellipse(7, -18, 9, 10);
  fill("white");
  ellipse(-9, -18, 3, 3);
  ellipse(5, -20, 3, 3);

  fill("#D62F7E");
  triangle(-6, -6, 6, -6, 0, 3);
  fill("#FF9F1C");
  triangle(-3, -4, 3, -4, 0, 0);

  noFill();
  stroke("#732B0E");
  strokeWeight(2.5);
  line(0, 3, 0, 16);
  arc(-11, 16, 22, 20, 0, 180);
  arc(11, 15, 22, 20, 0, 180);

  strokeWeight(1.8);
  line(-28, 4, -56, -3);
  line(-28, 8, -58, 9);
  line(-28, 12, -54, 23);

  line(28, -2, 56, -14);
  line(28, 1, 60, -1);
  line(28, 5, 58, 14);

  pop();
  pop();
}
