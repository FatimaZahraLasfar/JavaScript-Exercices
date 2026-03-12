const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function Fibo1(n) {

  n = Number(n);

  let u0 = 0;
  let u1 = 1;
  let u;

  if (n === 0) {
    console.log("Le terme est :", u0);
  }
  else if (n === 1) {
    console.log("Le terme est :", u1);
  }
  else {

    for (let i = 2; i <= n; i++) {
      u = u0 + u1;
      u0 = u1;
      u1 = u;
    }

    console.log("Le terme Fibonacci de rang", n, "est :", u1);
  }

  rl.close();
}

rl.question("Donnez une valeur : ", Fibo1);