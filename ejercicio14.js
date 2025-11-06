class Empleado {
  constructor(nombre, sueldoBase) {
    this.nombre = nombre;
    this.sueldoBase = sueldoBase;
  }
  calcularSueldo() {
    return this.sueldoBase;
  }
  mostrarInfo() {
    return `Empleado: ${this.nombre}\nSueldo base: $${this.sueldoBase.toFixed(2)}`;
  }
}
class Programador extends Empleado {
  constructor(nombre, sueldoBase, lenguaje) {
    super(nombre, sueldoBase);
    this.lenguaje = lenguaje;
  }
  calcularSueldo() {
    return super.calcularSueldo() * 1.1;
  }
  mostrarInfo() {
    return `${super.mostrarInfo()}\nLenguaje: ${this.lenguaje}\nSueldo total: $${this.calcularSueldo().toFixed(2)}`;
  }
}
class ProgramadorSenior extends Programador {
  constructor(nombre, sueldoBase, lenguaje) {
    super(nombre, sueldoBase, lenguaje);
  }
  calcularSueldo() {
    return super.calcularSueldo() * 1.25;
  }
  mostrarInfo() {
    return `${super.mostrarInfo()}\n(Senior con bono adicional del 25%)\nSueldo total final: $${this.calcularSueldo().toFixed(2)}`;
  }
}
let tipo = prompt("Ingrese el tipo de empleado (empleado, programador o senior):").toLowerCase();
let nombre = prompt("Ingrese el nombre:");
let sueldoBase = parseFloat(prompt("Ingrese el sueldo base:"));
if (tipo === "empleado") {
  let e = new Empleado(nombre, sueldoBase);
  console.log(e.mostrarInfo());
} else if (tipo === "programador") {
  let lenguaje = prompt("Ingrese el lenguaje de programación:");
  let p = new Programador(nombre, sueldoBase, lenguaje);
  console.log(p.mostrarInfo());
} else if (tipo === "senior") {
  let lenguaje = prompt("Ingrese el lenguaje de programación:");
  let ps = new ProgramadorSenior(nombre, sueldoBase, lenguaje);
  console.log(ps.mostrarInfo());
} else {
  console.log("Tipo de empleado no válido.");
}
