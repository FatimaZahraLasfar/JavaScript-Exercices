const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function Raca1(A){

  A = Number(A);

  let u = A / 2;

  while (Math.abs(u*u - A) >= 1e-6) {
    u = (u + A/u) / 2;
  }

  console.log("Valeur approchée de la racine carrée =", u);

  rl.close();
}

rl.question("Pour un nombre A entre 1 et 100 : ", Raca1);