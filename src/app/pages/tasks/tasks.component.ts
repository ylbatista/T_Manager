import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PrimeModule } from '../../shared/prime-ui/prime.module';
import { TaskCardComponent } from './task-card/task-card.component';
import { CalendarPickComponent } from './calendar-pick/calendar-pick.component';
import { PaginationComponent } from './pagination/pagination.component';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule, PrimeModule, TaskCardComponent, CalendarPickComponent, PaginationComponent
  ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TasksComponent { }
