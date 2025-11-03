let numero = parseFloat(prompt("Ingresa un número: "));
let decimal = numero % 1;
if (decimal === 0) {
    console.log(numero);
} else {
    if (decimal > 0 && decimal < 0.5) {
        console.log((numero - decimal));
    } else {
        console.log((numero - decimal) + 1);
    }
}
