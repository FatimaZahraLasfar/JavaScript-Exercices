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
    let result = "Cette durée équvaut à ";

    if (jours > 0) {
        result += jours + " jour" + (jours > 1 ? "s " : " ");
    }
    if (heures > 0) {
        result += heures + " heure" + (heures > 1 ? "s " : " ");
    }
    if (minutes > 0) {
        result += minutes + " minute" + (minutes > 1 ? "s " : " ");
    }
    if (secondes > 0) {
        result += secondes + " seconde" + (secondes > 1 ? "s " : " ");
    }

    console.log(result);

    rl.close();
}

rl.question("Une durée en secondes : ", hjms);