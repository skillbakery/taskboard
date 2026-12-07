import { Component } from '@angular/core';
import { SummaryTile } from '../summary-tile/summary-tile';
import { Task, TaskPriority } from '../models/task';
import { SAMPLE_TASKS } from '../models/sample-tasks';

@Component({
  selector: 'app-dashboard',
  imports: [SummaryTile],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  protected readonly heading = 'Dashboard';
  protected tasks: Task[] = SAMPLE_TASKS.map(t => ({ ...t }));
  protected search = '';

  // A method call in the template: Lesson 4 explains why computed() is better.
  protected filteredTasks(): Task[] {
    const term = this.search.trim().toLowerCase();
    return this.tasks.filter(t => t.title.toLowerCase().includes(term));
  }

  protected onSearch(event: Event): void {
    this.search = (event.target as HTMLInputElement).value;
  }

  protected priorityColor(priority: TaskPriority): string {
    return priority === 'high' ? '#e84c22' : priority === 'medium' ? '#b7791f' : '#555555';
  }

  protected markDone(task: Task): void {
    task.status = 'done';
    console.log(`Marked "${task.title}" done`);
  }
}
