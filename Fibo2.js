const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function Fibo2(x) {

  x = Number(x);

  let u0 = 0;
  let u1 = 1;
  let u = 1;
  let rang = 1;

  while (u <= x) {
    u = u0 + u1;
    u0 = u1;
    u1 = u;
    rang++;
  }

  console.log("Le premier terme supérieur est :", u);
  console.log("Son rang est :", rang);

  rl.close();
}

rl.question("Donnez une valeur : ", Fibo2);