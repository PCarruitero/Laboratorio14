function normalizarCalificaciones(calificaciones) {
  const max = Math.max(...calificaciones); 
  return calificaciones.map(nota => nota / max); 
}
let entrada = prompt("Ingrese las calificaciones separadas por espacios:");
let calificaciones = entrada.split(" ").map(Number);
let normalizadas = normalizarCalificaciones(calificaciones);
alert("Calificaciones normalizadas: " + normalizadas.join(", "));
console.log("Calificaciones normalizadas:", normalizadas);
