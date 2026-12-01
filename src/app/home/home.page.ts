
import { Component } from '@angular/core';
import {
  ToastController,
  ModalController
} from '@ionic/angular/lazy';

import { ModalSaludoComponent } from '../modal-saludo/modal-saludo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {

  pantalla = '0';
  primerNumero: number | null = null;
  operador: string | null = null;
  esperandoSegundoNumero = false;

  historial: string[] = [];

  constructor(
    private toastCtrl: ToastController,
    private modalCtrl: ModalController
  ) {}

  // Agregar números a la pantalla
  agregarNumero(numero: string) {
    if (this.esperandoSegundoNumero) {
      this.pantalla = numero;
      this.esperandoSegundoNumero = false;
      return;
    }

    if (this.pantalla === '0') {
      this.pantalla = numero;
    } else if (this.pantalla.length < 14) {
      this.pantalla += numero;
    }
  }

  // Agregar punto decimal
  agregarDecimal() {
    if (this.esperandoSegundoNumero) {
      this.pantalla = '0.';
      this.esperandoSegundoNumero = false;
      return;
    }

    if (!this.pantalla.includes('.')) {
      this.pantalla += '.';
    }
  }

  // Seleccionar operación
  seleccionarOperacion(op: string) {
    this.primerNumero = Number(this.pantalla);
    this.operador = op;
    this.esperandoSegundoNumero = true;
  }

  // Ejecutar operación
  async calcular() {
    if (this.primerNumero === null || this.operador === null) {
      return;
    }

    const a = this.primerNumero;
    const b = Number(this.pantalla);
    let resultado = 0;

    switch (this.operador) {
      case '+':
        resultado = a + b;
        break;

      case '-':
        resultado = a - b;
        break;

      case '*':
        resultado = a * b;
        break;

      case '/':
        if (b === 0) {
          await this.mostrarToast('No se puede dividir para cero');
          return;
        }
        resultado = a / b;
        break;

      case '^':
        resultado = Math.pow(a, b);
        break;
    }

    if (!Number.isFinite(resultado)) {
      await this.mostrarToast('Resultado fuera del rango permitido');
      return;
    }

    const resultadoTexto = Number(resultado.toPrecision(12)).toString();

    const operacion = `${a} ${this.operador} ${b} = ${resultadoTexto}`;

    this.historial.unshift(operacion);

    this.pantalla = resultadoTexto;
    this.primerNumero = null;
    this.operador = null;
    this.esperandoSegundoNumero = true;

    await this.mostrarToast('Operación realizada correctamente');
  }

  // Calcular raíz cuadrada
  async raizCuadrada() {
    const numero = Number(this.pantalla);

    if (numero < 0) {
      await this.mostrarToast('No existe raíz real de un número negativo');
      return;
    }

    const resultado = Math.sqrt(numero);
    const texto = Number(resultado.toPrecision(12)).toString();

    this.historial.unshift(`√${numero} = ${texto}`);

    this.pantalla = texto;
    this.primerNumero = null;
    this.operador = null;
    this.esperandoSegundoNumero = true;

    await this.mostrarToast('Raíz cuadrada calculada');
  }

  // Borrar toda la memoria (CE)
  limpiar() {
    this.pantalla = '0';
    this.primerNumero = null;
    this.operador = null;
    this.esperandoSegundoNumero = false;
  }

  // Borrar último dígito
  borrarDigito() {
    if (this.esperandoSegundoNumero) {
      return;
    }

    if (this.pantalla.length <= 1 ||
        (this.pantalla.length === 2 && this.pantalla.startsWith('-'))) {
      this.pantalla = '0';
    } else {
      this.pantalla = this.pantalla.slice(0, -1);
    }
  }

  // Mostrar notificación Toast
  async mostrarToast(mensaje: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      position: 'top',
      color: 'primary'
    });

    await toast.present();
  }

  // Abrir modal con historial
  async abrirHistorial() {
    const modal = await this.modalCtrl.create({
      component: ModalSaludoComponent,
      componentProps: {
        historial: this.historial
      },
      breakpoints: [0, 0.5, 0.85],
      initialBreakpoint: 0.5
    });

    await modal.present();
  }
}
