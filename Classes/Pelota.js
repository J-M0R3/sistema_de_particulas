class Pelota {
  constructor(x = mouseX, y = mouseY) {
    this.posx = x;
    this.posy = y;

    this.diam = random(12, 88);
    this.rad = this.diam / 2;

    this.velx = random(-1.5, 1.5);
    this.vely = random(-1.0, -4.0);

    this.alpha = 255;
    this.alphaDecay = random(2, 5);

    // t = número entre 0 y 1 para crear el degradado
    this.t = random();  

    // convertir color hex a color p5
    this.colA = color(color2);  // color principal del rombo
    this.colB = color(color3);  // color complementario para el degradado

    this.rotation = random(TWO_PI);
    this.rotSpeed = random(-0.03, 0.03);
  }

  actualizar() {
    if (this.posx > width - this.rad) {
      this.posx = width - this.rad;
      this.velx *= -1;
    } else if (this.posx < this.rad) {
      this.posx = this.rad;
      this.velx *= -1;
    }

    this.posx += this.velx;
    this.posy += this.vely;

    this.alpha -= this.alphaDecay;
    this.alpha = max(this.alpha, 0);

    this.rotation += this.rotSpeed;
  }

  visualizar() {
    push();
    translate(this.posx, this.posy);
    rotate(this.rotation);

    // color mezclado
    let c = lerpColor(this.colA, this.colB, this.t);
    c.setAlpha(this.alpha);

    fill(c);
    noStroke();

    // dibujar rombo (cuadrado rotado)
    rotate(PI / 4);
    rect(0, 0, this.diam * 0.7, this.diam * 0.7);

    pop();
  }
}


