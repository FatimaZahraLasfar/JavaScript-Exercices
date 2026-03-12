const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function triangle(taille) {
  const size = Number(taille);
  
  for (let i = 0; i < size; i++) {

    let spaces = "";
    let stars = "";

    for(let j = 0; j < size- i -1 ; j++){
      spaces+= " ";
    }
    
    for(let k = 0; k < 2 * i + 1; k++ ){
      stars += "*";
    }
    console.log(spaces + stars);
  }
  rl.close();
}

rl.question("Un motif de taille = ", triangle);