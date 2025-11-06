class Notificacion {
  enviar() {
    console.log("Enviando notificación genérica...");
  }
}
class Email extends Notificacion {
  enviar() {
    console.log("Enviando notificación por Email...");
  }
}
class SMS extends Notificacion {
  enviar() {
    console.log("Enviando notificación por SMS...");
  }
}
class Push extends Notificacion {
  enviar() {
    console.log("Enviando notificación Push...");
  }
}
function procesarNotificaciones(lista) {
  for (let notificacion of lista) {
    notificacion.enviar();
  }
}
let cantidad = parseInt(prompt("¿Cuántas notificaciones desea crear?"));
let listaNotificaciones = [];
for (let i = 0; i < cantidad; i++) {
  let tipo = prompt(`Ingrese el tipo de notificación #${i + 1} (email, sms o push):`).toLowerCase();
  if (tipo === "email") {
    listaNotificaciones.push(new Email());
  } else if (tipo === "sms") {
    listaNotificaciones.push(new SMS());
  } else if (tipo === "push") {
    listaNotificaciones.push(new Push());
  } else {
    console.log("Tipo no válido, se omitirá esta notificación.");
  }
}
procesarNotificaciones(listaNotificaciones);
