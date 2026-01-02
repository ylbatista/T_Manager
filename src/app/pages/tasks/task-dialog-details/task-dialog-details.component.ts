import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { TasksStatusService } from '../services/tasks-status.service';
import { PrimeModule } from '../../../shared/prime-ui/prime.module';

interface Fecha {
  data: string;
}

interface Actividad {
  tipoActividad: string,
  fecha: string,
  horaInicio: string,
  horaFin: string,
  horas: string,
}

interface Actividades {
  name: string,
  code?: string
}

@Component({
  selector: 'app-task-dialog-details',
  standalone: true,
  imports: [
    CommonModule, PrimeModule
  ],
  templateUrl: './task-dialog-details.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MessageService]
})
export class TaskDialogDetailsComponent {

  tipoActividad: Actividades[] | undefined;
  selectedActividad: Actividades | undefined;

  fechas = signal<Fecha[]>([]);
  fecha: Date | undefined;

  date1: Date | undefined;
  date2: Date | undefined;
  date3: Date | undefined;



  actividades!: Actividad[];
  selectedProduct!: Actividad;


  private messageService = inject(MessageService);
  private tasksStatusService = inject(TasksStatusService);

  ngOnInit() {
      this.tipoActividad = [
          { name: 'Programacion', code: 'NY' },
          { name: 'Reuniones Internas', code: 'RM' },
          { name: 'Capacitacion', code: 'LDN' },
      ];


      this.getTodayDate();

     this.actividades =  [
      {
        tipoActividad: 'Programacion',
        fecha: '12/12/2024',
        horaInicio: '08:30',
        horaFin: '13:00',
        horas: '4:30'
      },
      {
        tipoActividad: 'Programacion',
        fecha: '12/12/2024',
        horaInicio: '14:00',
        horaFin: '17:30',
        horas: '3:30'
      },
      {
        tipoActividad: 'Programacion',
        fecha: '12/12/2024',
        horaInicio: '08:30',
        horaFin: '13:00',
        horas: '4:30'
      },
      {
        tipoActividad: 'Programacion',
        fecha: '12/12/2024',
        horaInicio: '08:30',
        horaFin: '13:00',
        horas: '4:30'
      }
     ]
  }


  getTodayDate() {

    const fecha = new Date();
    const dia = fecha.getDate(); // Obtiene el día del mes
    const mes = fecha.getMonth() + 1; // Obtiene el mes (añade +1 porque los meses van de 0 a 11)
    const año = fecha.getFullYear(); // Obtiene el año


    const fechaFormateada = `${dia}/${mes}/${año}`;
    console.log(fechaFormateada); // Imprimirá algo como "12/1/2024"

    // Agregamos la nueva fecha al array en la signal
    this.fechas.set([...this.fechas(), { data: fechaFormateada }]);

  }


  selectProduct(product: any) {
    this.messageService.add({ severity: 'info', summary: 'Product Selected', detail: product.name });
  }

  closeTask() {
    //TODO: logica para cerrar la tarea

    //actualizar estado
    this.tasksStatusService.changeStatus('cerrado')
  }
}
