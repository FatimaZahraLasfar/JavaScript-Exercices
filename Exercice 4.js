const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function triangle1(taille) {
  const size = Number(taille);          
  
  let iter = 0;
  let motif = "*";
  while (iter < size) {
    console.log(motif);
    iter++;
    motif += "*";                       
  }
  rl.close();
}

function triangle2(taille) {
  const size = Number(taille);          
   let motif = "*";
  for(let i=0; i<size; i++){
    console.log(motif);
    motif += "*";  
  }
  rl.close();
};

rl.question("Un motif de taille = ", triangle2);
