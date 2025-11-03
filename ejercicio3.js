function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
min = 1;
max = 6;
let lazamiento1 = numeroAleatorio(min, max);
let lazamiento2 = numeroAleatorio(min, max);
let suma = lazamiento1 + lazamiento2;
console.log("El resultado de la suma de los dos dados es: " + suma);