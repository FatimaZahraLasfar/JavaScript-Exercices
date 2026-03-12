const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function troisNombres(a, b, c) {
  let nombres = [a, b, c];
  nombres.sort((x, y) => x - y);
  console.log(`les nombres dans l'ordre croissant : ${nombres.join(' ')}`);
  rl.close();
}

rl.question('1er nombre : ', (nb1) => {
  rl.question('2ème nombre : ', (nb2) => {
    rl.question('3ème nombre : ', (nb3) => {

        troisNombres(parseFloat(nb1), parseFloat(nb2), parseFloat(nb3));
    });
  });
});