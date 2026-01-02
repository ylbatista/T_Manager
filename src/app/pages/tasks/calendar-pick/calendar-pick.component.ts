import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PrimeModule } from '../../../shared/prime-ui/prime.module';

@Component({
  selector: 'app-calendar',
  templateUrl: 'calendar-pick.component.html',
  styleUrls: ['calendar-pick.component.scss'],
  providers: [

  ],
  standalone: true,
  imports: [
    FormsModule, PrimeModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarPickComponent {

  date1: Date | undefined;

  constructor() {
    // Inicializa la fecha con la fecha actual
    this.date1 = new Date();

  }

  // Método para capturar la fecha seleccionada con ngModelChange
  onDateChange(event: Date) {
    console.log('Fecha seleccionada:', event.getDate());
  }
}
