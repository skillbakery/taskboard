import { Component, input, linkedSignal, output } from '@angular/core';
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Task, TaskStatus } from '../../../models/task';
import { StatusPicker } from '../status-picker/status-picker';
import { DueStatusPipe } from '../../../shared/pipes/due-status-pipe';

@Component({
  selector: 'app-task-detail',
  imports: [StatusPicker, DatePipe, TitleCasePipe, UpperCasePipe, DueStatusPipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {
  readonly task = input.required<Task>();
  readonly statusChange = output<TaskStatus>();
  readonly closed = output<void>();
  protected readonly status = linkedSignal(() => this.task().status);

  protected save(): void {
    this.statusChange.emit(this.status());
  }
}
