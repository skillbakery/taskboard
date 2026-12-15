import { Component, model } from '@angular/core';
import { TaskStatus } from '../../../models/task';

/** A two-way bindable control: <app-status-picker [(value)]="status" /> */
@Component({
  selector: 'app-status-picker',
  templateUrl: './status-picker.html',
  styleUrl: './status-picker.css'
})
export class StatusPicker {
  readonly value = model<TaskStatus>('todo');
  protected readonly options: { value: TaskStatus; label: string }[] = [
    { value: 'todo', label: 'To do' },
    { value: 'in-progress', label: 'In progress' },
    { value: 'done', label: 'Done' }
  ];
}
