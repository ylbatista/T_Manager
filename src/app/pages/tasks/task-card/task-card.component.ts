import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal, OnChanges, Signal } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { PrimeModule } from '../../../shared/prime-ui/prime.module';
import { TasksStatusService } from '../services/tasks-status.service';
import { TaskDialogDetailsComponent } from '../task-dialog-details/task-dialog-details.component';



@Component({
  selector: 'app-task-card',
  standalone: true,
  providers: [MessageService],
  imports: [
    CommonModule, PrimeModule,
    TaskDialogDetailsComponent,
],
  templateUrl: './task-card.component.html',
  styles: `
    :host {
      display: block;
    }
    ::ng-deep .p-dialog {
      z-index: -2 /* Ajusta según sea necesario */
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCardComponent {
  // items: MenuItem[];

  visible = signal<boolean>(false);
  taskState = signal<string>('detenido');

  taskStatusService = inject(TasksStatusService);
  private messageService = inject(MessageService);

  changeStatus(status: string) {
    this.taskStatusService.changeStatus( status );
    this.updateState();
    this.toast( status );
  }

  updateState() {
    this.taskState.set( this.taskStatusService.taskState() );
  }

  opendDialog(event: any) {
    this.visible.set(true);
    console.log('send data to modal', event);
  }

  toast(status: string) {

    console.log({status});

    switch (status) {
      case 'iniciado' :
        this.messageService.add({ severity: 'success', summary: 'Tarea Iniciada', detail: status });
        return;

      case 'reanudado' :
        this.messageService.add({ severity: 'success', summary: 'Tarea Reanudada', detail: status });
        return;

        case 'pausado' :
          this.messageService.add({ severity: 'info', summary: 'Tarea Pausada', detail: status });
          return;

    }

    // this.messageService.add({ severity: 'info', summary: 'Product Selected', detail: status });
  }


}
