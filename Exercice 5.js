const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function Premier(n) {

  n = Number(n);
  let diviseurs = [];

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      diviseurs.push(i);
    }
  }

  if (diviseurs.length === 0 && n > 1) {
    console.log(n + " est un nombre premier");
  } else {
    console.log(n + " n'est pas un nombre premier, il est divisible par : " + diviseurs.join(", "));
  }

  rl.close();
}

rl.question("Un entier positif : ", Premier);