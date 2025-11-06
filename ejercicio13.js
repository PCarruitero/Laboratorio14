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
let usuarios = [];
let cantidad = parseInt(prompt("¿Cuántos usuarios desea registrar?"));
for (let i = 0; i < cantidad; i++) {
  let tipo = prompt(`Ingrese el tipo de usuario #${i + 1} (cliente o administrador):`).toLowerCase();
  let nombre = prompt("Ingrese el nombre:");
  let email = prompt("Ingrese el email:");
  if (tipo === "cliente") {
    let nivel = parseInt(prompt("Ingrese el nivel de fidelidad (1-5):"));
    usuarios.push(new Cliente(nombre, email, nivel));
  } else if (tipo === "administrador") {
    let permisos = prompt("Ingrese los permisos separados por coma (crear, editar, eliminar):").split(",");
    usuarios.push(new Administrador(nombre, email, permisos));
  } else {
    console.log("Tipo no válido, se omitirá este usuario.");
  }
}
console.log("Información de los usuarios registrados:");
for (let usuario of usuarios) {
  console.log(usuario.mostrarInfo());
}