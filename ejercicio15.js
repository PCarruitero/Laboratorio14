class Cuenta {
  #saldo;
  constructor(saldoInicial) {
    this.#saldo = saldoInicial;
  }
  getSaldo() {
    return this.#saldo;
  }
  depositar(monto) {
    if (monto > 0) {
      this.#saldo += monto;
      console.log(`Depósito realizado. Saldo actual: $${this.#saldo.toFixed(2)}`);
    } else {
      console.log("Monto inválido para depósito.");
    }
  }
  retirar(monto) {
    if (monto > 0 && monto <= this.#saldo) {
      this.#saldo -= monto;
      console.log(`Retiro realizado. Saldo actual: $${this.#saldo.toFixed(2)}`);
    } else {
      console.log("Fondos insuficientes o monto inválido.");
    }
  }
  transferir(cuentaDestino, monto) {
    if (monto > 0 && monto <= this.#saldo) {
      this.retirar(monto);
      cuentaDestino.depositar(monto);
      console.log(`Transferencia de $${monto.toFixed(2)} realizada con éxito.`);
    } else {
      console.log("Transferencia no válida.");
    }
  }
}
class CuentaAhorro extends Cuenta {
  constructor(saldoInicial) {
    super(saldoInicial);
  }
  retirar(monto) {
    if (monto > 0 && monto <= this.getSaldo()) {
      super.retirar(monto);
    } else {
      console.log("No puede retirar más de su saldo en la cuenta de ahorro.");
    }
  }
}
class CuentaCorriente extends Cuenta {
  constructor(saldoInicial, limiteSobregiro) {
    super(saldoInicial);
    this.limiteSobregiro = limiteSobregiro;
  }
  retirar(monto) {
    if (monto > 0 && monto <= this.getSaldo() + this.limiteSobregiro) {
      let nuevoSaldo = this.getSaldo() - monto;
      console.log(`Retiro realizado. Saldo actual: $${nuevoSaldo.toFixed(2)} (puede incluir sobregiro)`);
    } else {
      console.log("Monto supera el límite permitido de sobregiro.");
    }
  }
  transferir(cuentaDestino, monto) {
    if (monto > 0 && monto <= this.getSaldo() + this.limiteSobregiro) {
      console.log(`Transferencia de $${monto.toFixed(2)} desde cuenta corriente realizada.`);
      cuentaDestino.depositar(monto);
    } else {
      console.log("Transferencia excede el límite de sobregiro.");
    }
  }
}
let tipo = prompt("Ingrese el tipo de cuenta (ahorro o corriente):").toLowerCase();
let saldo = parseFloat(prompt("Ingrese el saldo inicial:"));
let cuenta;
if (tipo === "ahorro") {
  cuenta = new CuentaAhorro(saldo);
} else if (tipo === "corriente") {
  let limite = parseFloat(prompt("Ingrese el límite de sobregiro:"));
  cuenta = new CuentaCorriente(saldo, limite);
} else {
  console.log("Tipo de cuenta no válido.");
}
if (cuenta) {
  let accion = prompt("¿Desea depositar, retirar o transferir?").toLowerCase();
  if (accion === "depositar") {
    let monto = parseFloat(prompt("Ingrese el monto a depositar:"));
    cuenta.depositar(monto);
  } else if (accion === "retirar") {
    let monto = parseFloat(prompt("Ingrese el monto a retirar:"));
    cuenta.retirar(monto);
  } else if (accion === "transferir") {
    let saldoDestino = parseFloat(prompt("Ingrese el saldo inicial de la cuenta destino:"));
    let cuentaDestino = new CuentaAhorro(saldoDestino);
    let monto = parseFloat(prompt("Ingrese el monto a transferir:"));
    cuenta.transferir(cuentaDestino, monto);
  } else {
    console.log("Acción no válida.");
  }
}
