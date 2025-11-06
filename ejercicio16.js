class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }
}
class Carrito {
  constructor() {
    this.productos = [];
  }
  agregarProducto(producto) {
    this.productos.push(producto);
    console.log(`Producto agregado: ${producto.nombre} - $${producto.precio.toFixed(2)}`);
  }
  calcularTotal() {
    return this.productos.reduce((total, p) => total + p.precio, 0);
  }
  mostrarResumen() {
    console.log("Resumen del carrito:");
    this.productos.forEach((p, i) => {
      console.log(`${i + 1}. ${p.nombre} - $${p.precio.toFixed(2)}`);
    });
    console.log(`Total a pagar: $${this.calcularTotal().toFixed(2)}`);
  }
}
let carrito = new Carrito();
let cantidad = parseInt(prompt("¿Cuántos productos desea agregar al carrito?"));
for (let i = 0; i < cantidad; i++) {
  let nombre = prompt(`Ingrese el nombre del producto #${i + 1}:`);
  let precio = parseFloat(prompt(`Ingrese el precio del producto #${i + 1}:`));
  let producto = new Producto(nombre, precio);
  carrito.agregarProducto(producto);
}
carrito.mostrarResumen();