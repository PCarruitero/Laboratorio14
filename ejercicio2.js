function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let min = parseInt(prompt("Ingrese el número mínimo:"));
let max = parseInt(prompt("Ingrese el número máximo:"));
let resultado = numeroAleatorio(min, max);
console.log("El número aleatorio generado es: " + resultado);
