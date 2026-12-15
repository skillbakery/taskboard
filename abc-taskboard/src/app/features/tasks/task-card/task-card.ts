import { Component, input, output } from '@angular/core';
import { Task, TaskPriority } from '../../../models/task';

/** Presentational: shows one task, reports clicks. Holds no state of its own. */
@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCard {
  readonly task = input.required<Task>();
  readonly active = input(false);
  readonly picked = output<number>();
  readonly completed = output<number>();

  protected priorityColor(priority: TaskPriority): string {
    return priority === 'high' ? '#e84c22' : priority === 'medium' ? '#b7791f' : '#555555';
  }

  protected complete(event: MouseEvent): void {
    event.stopPropagation(); // don't also select the card
    this.completed.emit(this.task().id);
  }
}
