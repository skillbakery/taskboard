import { Component, input, linkedSignal, output } from '@angular/core';
import { Task, TaskStatus } from '../../../models/task';
import { StatusPicker } from '../status-picker/status-picker';

@Component({
  selector: 'app-task-detail',
  imports: [StatusPicker],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {
  readonly task = input.required<Task>();
  readonly statusChange = output<TaskStatus>();
  readonly closed = output<void>();

  // A writable signal that resets to the task's status whenever a different task arrives.
  protected readonly status = linkedSignal(() => this.task().status);

  protected save(): void {
    this.statusChange.emit(this.status());
  }
}
