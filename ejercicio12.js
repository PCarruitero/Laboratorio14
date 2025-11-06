class Usuario {
  constructor(nombre, email) {
    this.nombre = nombre;
    this.email = email;
  }
  mostrarInfo() {
    return `Nombre: ${this.nombre}\nEmail: ${this.email}`;
  }
}
class Cliente extends Usuario {
  constructor(nombre, email, nivelFidelidad) {
    super(nombre, email);
    this.nivelFidelidad = nivelFidelidad;
  }
  mostrarInfo() {
    return `${super.mostrarInfo()}\nNivel de fidelidad: ${this.nivelFidelidad}`;
  }
}
class Administrador extends Usuario {
  constructor(nombre, email, permisos) {
    super(nombre, email);
    this.permisos = permisos;
  }
  mostrarInfo() {
    return `${super.mostrarInfo()}\nPermisos: ${this.permisos.join(", ")}`;
  }
}
let tipo = prompt("Ingrese el tipo de usuario (cliente o administrador):").toLowerCase();
if (tipo === "cliente") {
  let nombre = prompt("Ingrese el nombre del cliente:");
  let email = prompt("Ingrese el email del cliente:");
  let nivel = parseInt(prompt("Ingrese el nivel de fidelidad (1-5):"));
  let cliente = new Cliente(nombre, email, nivel);
  console.log(cliente.mostrarInfo());
} else if (tipo === "administrador") {
  let nombre = prompt("Ingrese el nombre del administrador:");
  let email = prompt("Ingrese el email del administrador:");
  let permisos = prompt("Ingrese los permisos separados por coma (crear, editar, eliminar):").split(",");
  let admin = new Administrador(nombre, email, permisos);
  console.log(admin.mostrarInfo());
} else {
  console.log("Tipo de usuario no válido.");
}
