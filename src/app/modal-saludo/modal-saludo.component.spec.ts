import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { ModalSaludoComponent } from './modal-saludo.component';

describe('ModalSaludoComponent', () => {
  let component: ModalSaludoComponent;
  let fixture: ComponentFixture<ModalSaludoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalSaludoComponent],
      imports: [IonicModule.forRoot()],
    });

    fixture = TestBed.createComponent(ModalSaludoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
