const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function degreC(tempF){
let tempC = (5/9) * (tempF - 32);

  console.log("Cette température équivaut à " + tempC.toFixed(1) + " degrés Celsius");
    rl.close();

}
rl.question("Une température en Fahrenheit : ", degreC);