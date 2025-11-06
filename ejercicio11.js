class Figura {
  constructor(nombre) {
    this.nombre = nombre;
  }
  area() {
    console.log("El método area() debe ser sobrescrito por la subclase.");
  }
  perimetro() {
    console.log("El método perimetro() debe ser sobrescrito por la subclase.");
  }
}
class Cuadrado extends Figura {
  constructor(lado) {
    super("Cuadrado");
    this.lado = lado;
  }
  area() {
    return this.lado * this.lado;
  }
  perimetro() {
    return 4 * this.lado;
  }
}
class Triangulo extends Figura {
  constructor(base, altura, lado1, lado2, lado3) {
    super("Triángulo");
    this.base = base;
    this.altura = altura;
    this.lado1 = lado1;
    this.lado2 = lado2;
    this.lado3 = lado3;
  }
  area() {
    return (this.base * this.altura) / 2;
  }
  perimetro() {
    return this.lado1 + this.lado2 + this.lado3;
  }
}
let tipo = prompt("Ingrese el tipo de figura (cuadrado o triangulo):").toLowerCase();
if (tipo === "cuadrado") {
  let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
  let figura = new Cuadrado(lado);
  console.log(`Área: ${figura.area()}`);
  console.log(`Perímetro: ${figura.perimetro()}`);
} else if (tipo === "triangulo") {
  let base = parseFloat(prompt("Ingrese la base del triángulo:"));
  let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));
  let lado1 = parseFloat(prompt("Ingrese el lado 1 del triángulo:"));
  let lado2 = parseFloat(prompt("Ingrese el lado 2 del triángulo:"));
  let lado3 = parseFloat(prompt("Ingrese el lado 3 del triángulo:"));
  let figura = new Triangulo(base, altura, lado1, lado2, lado3);
  console.log(`Área: ${figura.area()}`);
  console.log(`Perímetro: ${figura.perimetro()}`);
} else {
  console.log("Tipo de figura no válido.");
}
