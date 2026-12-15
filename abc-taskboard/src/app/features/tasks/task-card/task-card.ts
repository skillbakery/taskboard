import { Component, input, output } from '@angular/core';
import { DatePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { Task } from '../../../models/task';
import { DueStatusPipe } from '../../../shared/pipes/due-status-pipe';
import { PriorityHighlight } from '../../../shared/directives/priority-highlight';

@Component({
  selector: 'app-task-card',
  imports: [DatePipe, SlicePipe, TitleCasePipe, DueStatusPipe, PriorityHighlight],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCard {
  readonly task = input.required<Task>();
  readonly active = input(false);
  readonly picked = output<number>();
  readonly completed = output<number>();

  protected complete(event: MouseEvent): void {
    event.stopPropagation();
    this.completed.emit(this.task().id);
  }
}
