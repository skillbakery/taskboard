import { Component, computed, effect, signal } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { Task, TaskStatus } from '../models/task';
import { SAMPLE_TASKS } from '../models/sample-tasks';
import { daysFromToday } from '../models/dates';
import { SummaryTile } from '../summary-tile/summary-tile';
import { Panel } from '../shared/panel/panel';
import { TaskList } from '../features/tasks/task-list/task-list';
import { TaskDetail } from '../features/tasks/task-detail/task-detail';

/** Container: owns the state, passes it down with inputs, handles events from children. */
@Component({
  selector: 'app-dashboard',
  imports: [SummaryTile, Panel, TaskList, TaskDetail, PercentPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  protected readonly tasks = signal<Task[]>(SAMPLE_TASKS.map(t => ({ ...t })));
  protected readonly search = signal('');
  protected readonly selectedId = signal<number | null>(null);

  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.tasks().filter(t => t.title.toLowerCase().includes(term));
  });
  protected readonly selected = computed(() => this.tasks().find(t => t.id === this.selectedId()) ?? null);
  protected readonly total = computed(() => this.tasks().length);
  protected readonly doneCount = computed(() => this.tasks().filter(t => t.status === 'done').length);
  protected readonly openCount = computed(() => this.total() - this.doneCount());
  protected readonly overdueCount = computed(() => {
    const today = daysFromToday(0);
    return this.tasks().filter(t => t.status !== 'done' && t.dueDate < today).length;
  });
  // A ratio between 0 and 1: the percent pipe formats it for display.
  protected readonly completion = computed(() =>
    this.total() === 0 ? 0 : this.doneCount() / this.total()
  );

  constructor() {
    effect(() => console.log(`Open tasks: ${this.openCount()}`));
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected markDone(id: number): void {
    this.setStatus(id, 'done');
  }

  protected setStatus(id: number, status: TaskStatus): void {
    this.tasks.update(list => list.map(t => (t.id === id ? { ...t, status } : t)));
  }
}
