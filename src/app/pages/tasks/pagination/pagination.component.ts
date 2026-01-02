import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PaginatorState } from 'primeng/paginator';
import { PrimeModule } from '../../../shared/prime-ui/prime.module';


interface PageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    CommonModule, PrimeModule
  ],
  templateUrl: './pagination.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent {
  first: number = 0;

    rows: number = 6;

    onPageChange(event: PaginatorState) {
      const first = event.first || 0;  // Usa un valor por defecto si 'first' es undefined
      const rows = event.rows || 6;   // Igualmente, proporciona un valor predeterminado para 'rows'
      console.log('Página seleccionada:', first, 'Número de filas:', rows);
    }
}
