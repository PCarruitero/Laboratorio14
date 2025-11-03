function gradosARadianes(grados) {
    return (grados * Math.PI) / 180;
}
function radianesAGrados(radianes) {
    return (radianes * 180) / Math.PI;
}
let grados = parseFloat(prompt("Ingrese un valor en grados:"));
let radianes = parseFloat(prompt("Ingrese un valor en radianes:"));
console.log(grados + " grados son " + gradosARadianes(grados) + " radianes.");
console.log(radianes + " radianes son " + radianesAGrados(radianes) + " grados.");