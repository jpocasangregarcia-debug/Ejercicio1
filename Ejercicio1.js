// Ejercicio1
let numero = 5;

if (numero % 2 === 0) {
    console.log("Es par");
} else {
    console.log("Es impar");
}
// Ejercicio2
let edad = 16;

if (edad >= 16) {
    console.log("Podés votar");
} else {
    console.log("Todavia no podés votar");
}
// Ejercicio3
let nota = 1;

if (nota >= 9 && nota <= 10) {
    console.log("Excelente");
} else if (nota >= 6 && nota <=8) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}
// Ejercicio4
let precio = 6000;
let descuento;

if (precio >= 10000) {
    descuento = precio * 0.20;
} else if (precio >= 5000) {
    descuento = precio * 0.10;
} else {
    descuento = 0;
}

let precioFinal = precio - descuento;

console.log(`El precio final es: $${precioFinal}`);
// Ejercicio5
let edad2 = 20;
let tiene_entrada = true;

if (edad2 >= 18 && tiene_entrada) {
    console.log("Podés entrar");
} else {
    console.log("No podés entrar");
}
// Ejercicio6
let numero2 = 7;

if (numero2 > 0) 
console.log(numero2 % 2 === 0 ? "Es par" : "Es impar");
