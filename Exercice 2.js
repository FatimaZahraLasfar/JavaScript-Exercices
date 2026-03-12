const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function hjms(nbSec){

    nbSec = parseInt(nbSec);

    let jours = parseInt((nbSec / 86400));
    let heures = parseInt((nbSec % 86400) / 3600);
    let minutes = parseInt((nbSec % 3600) / 60);
    let secondes = parseInt(nbSec % 60);
    let result = "Cette durée équvaut à "+jours +" jours "+heures
        +" heures " +minutes + " minutes " + secondes +" secondes "

    console.log(result);

    rl.close();
}

rl.question("Une durée en secondes : ", hjms);