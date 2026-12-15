import { Component, input, output } from '@angular/core';
import { Task } from '../../../models/task';
import { TaskCard } from '../task-card/task-card';

/** Presentational: renders cards for the tasks it is given and forwards their events. */
@Component({
  selector: 'app-task-list',
  imports: [TaskCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  readonly tasks = input.required<Task[]>();
  readonly selectedId = input<number | null>(null);
  readonly taskPicked = output<number>();
  readonly taskCompleted = output<number>();
}
