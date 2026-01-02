import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';


@Component({
  selector: 'app-capacitaciones',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './capacitaciones.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CapacitacionesComponent { }
