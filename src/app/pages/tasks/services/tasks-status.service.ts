import { inject, Injectable, signal } from '@angular/core';
import { MessageService } from 'primeng/api';

interface State {
  state: 'detenido' | 'iniciado' | 'pausado' | 'reanudado' | 'cerrado'
}

@Injectable({
  providedIn: 'root'
})
export class TasksStatusService {

  taskState = signal<string>('detenido');

  constructor() { }


  changeStatus(status: string) {
    this.taskState.set(status )
    // console.log(this.taskState());
  }


}
