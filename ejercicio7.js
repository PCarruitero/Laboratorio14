let x1 = parseFloat(prompt("Ingrese la coordenada x1:"));
let y1 = parseFloat(prompt("Ingrese la coordenada y1:"));
let x2 = parseFloat(prompt("Ingrese la coordenada x2:"));
let y2 = parseFloat(prompt("Ingrese la coordenada y2:"));
let distancia = Math.hypot(x2 - x1, y2 - y1);
console.log("La distancia entre los dos puntos es: " + distancia);
let distancias = Math.hypot(x1, y1) + Math.hypot(x2, y2);
console.log("La suma de las distancias desde el origen es: " + distancias);