import { Component } from '@angular/core';
import { Task } from '../models/task';
import { daysFromToday } from '../models/dates';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCard {
  // One hard-coded task for now. Lab 3 renders a list; Lab 5 passes the task in with input().
  protected task: Task = {
    id: 1,
    title: 'Prepare onboarding pack',
    description: 'Collect laptop, badge and welcome guide for the new analyst.',
    status: 'todo',
    priority: 'high',
    dueDate: daysFromToday(3)
  };

  protected notes: string[] = [];

  protected markDone(event: MouseEvent): void {
    this.task.status = 'done';
    console.log(`Marked "${this.task.title}" done via ${event.type}`);
  }

  protected addNote(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value.trim()) {
      this.notes.push(input.value.trim());
      input.value = '';
    }
  }
}
