import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';


@Component({
  selector: 'app-incidencias',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './incidencias.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class IncidenciasComponent { }
