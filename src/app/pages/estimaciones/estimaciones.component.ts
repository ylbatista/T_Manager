import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PrimeModule } from '../../shared/prime-ui/prime.module';


@Component({
  selector: 'app-estimaciones',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
  imports: [
    CommonModule, PrimeModule
  ],
  templateUrl: './estimaciones.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class EstimacionesComponent {
  customers!: any[];

    selectedCustomers!: any;

    // constructor(private customerService: CustomerService) {}

    // ngOnInit() {
    //     this.customerService.getCustomersMini().then((data) => (this.customers = data));
    // }

    getSeverity(status: string): string {
      if (status === 'alta') {
        return 'danger';
      } else if (status === 'media') {
        return 'warning';
      } else if (status === 'baja') {
        return 'success';
      }

      // Asegúrate de retornar algo en caso de que ninguna de las condiciones se cumpla
      return 'info'; // O cualquier valor predeterminado que tenga sentido para tu lógica
    }

}
