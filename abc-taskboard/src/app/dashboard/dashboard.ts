import { Component, computed, effect, signal } from '@angular/core';
import { Task, TaskPriority } from '../models/task';
import { SAMPLE_TASKS } from '../models/sample-tasks';
import { daysFromToday } from '../models/dates';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  protected readonly heading = 'Dashboard';

  // Writable state: the generic <Task[]> fixes the value type.
  protected readonly tasks = signal<Task[]>(SAMPLE_TASKS.map(t => ({ ...t })));
  protected readonly search = signal('');

  // Derived state: recalculated only when a signal it reads changes, and cached in between.
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.tasks().filter(t => t.title.toLowerCase().includes(term));
  });
  protected readonly total = computed(() => this.tasks().length);
  protected readonly doneCount = computed(() => this.tasks().filter(t => t.status === 'done').length);
  protected readonly openCount = computed(() => this.total() - this.doneCount());
  protected readonly overdueCount = computed(() => {
    const today = daysFromToday(0);
    return this.tasks().filter(t => t.status !== 'done' && t.dueDate < today).length;
  });
  protected readonly completion = computed(() =>
    this.total() === 0 ? 0 : Math.round((this.doneCount() / this.total()) * 100)
  );

  constructor() {
    // A side effect: logging. Never use an effect to copy one signal into another.
    effect(() => console.log(`Open tasks: ${this.openCount()}`));
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected markDone(id: number): void {
    // Immutable update: a new array containing a new object for the changed task.
    this.tasks.update(list =>
      list.map(t => (t.id === id ? { ...t, status: 'done' as const } : t))
    );
  }

  protected reset(): void {
    this.tasks.set(SAMPLE_TASKS.map(t => ({ ...t })));
  }

  protected priorityColor(priority: TaskPriority): string {
    return priority === 'high' ? '#e84c22' : priority === 'medium' ? '#b7791f' : '#555555';
  }
}
