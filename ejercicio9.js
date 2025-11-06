class Producto {
  #nombre;
  #precio;
  #stock;
  constructor(nombre, precio, stock) {
    this.#nombre = nombre;
    this.setPrecio(precio);
    this.setStock(stock);
  }
  setPrecio(precio) {
    if (precio > 0) {
      this.#precio = precio;
    } else {
      console.log("El precio debe ser mayor que 0.");
    }
  }
  setStock(stock) {
    if (stock >= 0) {
      this.#stock = stock;
    } else {
      console.log("El stock no puede ser negativo.");
    }
  }
  getNombre() {
    return this.#nombre;
  }
  getPrecio() {
    return this.#precio;
  }
  getStock() {
    return this.#stock;
  }
  vender(cantidad) {
    if (cantidad > 0 && cantidad <= this.#stock) {
      this.#stock -= cantidad;
      console.log(`Venta realizada: ${cantidad} unidades vendidas.`);
    } else {
      console.log("No hay suficiente stock para esta venta.");
    }
  }

  mostrarInfo() {
    console.log(`Producto: ${this.#nombre}Precio: $${this.#precio}Stock disponible: ${this.#stock}`);
  }
}
let nombre = prompt("Ingrese el nombre del producto:");
let precio = parseFloat(prompt("Ingrese el precio del producto:"));
let stock = parseInt(prompt("Ingrese el stock inicial:"));
let producto = new Producto(nombre, precio, stock);
producto.mostrarInfo();
let cantidadVenta = parseInt(prompt("¿Cuántas unidades desea vender?"));
producto.vender(cantidadVenta);
producto.mostrarInfo();
