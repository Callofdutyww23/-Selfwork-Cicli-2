let sommaDispari = 0;
let countDispari = 0;

for (let i = 1; i <= 20; i++) {

    if (i % 2 === 0) {
        console.log(i); // stampa i numeri pari
    } else {
        sommaDispari += i;
        countDispari++;
    }
}

let mediaDispari = sommaDispari / countDispari;

console.log("Media dei numeri dispari:", mediaDispari);