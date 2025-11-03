function crearContraseña() {
    const longitud = 6;
    let contraseña = "";
    for (let i = 0; i < longitud; i++) {
        let digito = Math.floor(Math.random() * 10);
        contraseña += digito;
    }
    return contraseña;
}
let nuevaContraseña = crearContraseña();
console.log("La nueva contraseña generada es: " + nuevaContraseña);
