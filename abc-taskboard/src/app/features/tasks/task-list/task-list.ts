import { Component, inject } from '@angular/core';
import { TaskCard } from '../task-card/task-card';
import { TaskService } from '../../../core/services/task-service';

/** Reads tasks straight from TaskService: the tasks input and both outputs are no longer needed. */
@Component({
  selector: 'app-task-list',
  imports: [TaskCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  protected readonly svc = inject(TaskService);
}
