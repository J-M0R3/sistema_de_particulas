let pelotas = [];

// PALETA DE COLORES ─ puedes cambiar estos 3
let color1 = "#0db58bff";   // fondo verde
let color2 = "#ffe600";   // color base rombo
let color3 = "#ff3d00";   // color final rombo (degradado)

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
}

function draw() {
  background(color1);  // ← usa el color del fondo

  if (
    mouseX >= 0 && mouseX <= width &&
    mouseY >= 0 && mouseY <= height
  ) {
    pelotas.push(new Pelota(mouseX, mouseY));
  }

  for (let i = pelotas.length - 1; i >= 0; i--) {
    pelotas[i].actualizar();
    pelotas[i].visualizar();

    if (pelotas[i].alpha <= 0) {
      pelotas.splice(i, 1);
    }
  }
}

 