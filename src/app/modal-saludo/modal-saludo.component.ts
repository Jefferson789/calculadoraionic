
import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-modal-saludo',
  templateUrl: './modal-saludo.component.html',
  styleUrls: ['./modal-saludo.component.scss'],
  standalone: false
})
export class ModalSaludoComponent {

  @Input() historial: string[] = [];

  constructor(
    private modalCtrl: ModalController
  ) {}

  cerrar() {
    this.modalCtrl.dismiss();
  }

  limpiarHistorial() {
    this.historial = [];
  }
}
