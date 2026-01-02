import { NgModule } from '@angular/core';

// Importa los módulos de PrimeNG que necesitas
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DividerModule } from 'primeng/divider';
import { MenuModule } from 'primeng/menu';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToolbarModule } from 'primeng/toolbar';
import { PaginatorModule } from 'primeng/paginator';
import { BadgeModule } from 'primeng/badge';


@NgModule({

  declarations: [],
  exports: [
    ButtonModule,
    InputTextModule,
    CardModule,
    TableModule,
    DropdownModule,
    CalendarModule,
    CheckboxModule,
    DialogModule,
    ToastModule,
    InputTextareaModule,
    ProgressSpinnerModule,
    DividerModule,
    MenuModule,
    SplitButtonModule,
    ToolbarModule,
    PaginatorModule,
    BadgeModule


  ],
})
export class PrimeModule {}
