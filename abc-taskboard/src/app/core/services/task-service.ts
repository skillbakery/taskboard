import { Injectable, computed, signal } from '@angular/core';
import { Task, TaskStatus } from '../../models/task';
import { SAMPLE_TASKS } from '../../models/sample-tasks';
import { daysFromToday } from '../../models/dates';

/** Single source of truth for TaskBoard's task state and business rules.
 *  providedIn: 'root' -> one shared instance (a singleton) for the whole application. */
@Injectable({ providedIn: 'root' })
export class TaskService {
  // Writable state stays private: only this service can change it.
  private readonly _tasks = signal<Task[]>([]);
  private readonly _search = signal('');
  private readonly _selectedId = signal<number | null>(null);

  // Components get read-only views.
  readonly tasks = this._tasks.asReadonly();
  readonly search = this._search.asReadonly();
  readonly selectedId = this._selectedId.asReadonly();

  readonly filtered = computed(() => {
    const term = this._search().trim().toLowerCase();
    return this._tasks().filter(t => t.title.toLowerCase().includes(term));
  });
  readonly selected = computed(() => this._tasks().find(t => t.id === this._selectedId()) ?? null);
  readonly total = computed(() => this._tasks().length);
  readonly doneCount = computed(() => this._tasks().filter(t => t.status === 'done').length);
  readonly openCount = computed(() => this.total() - this.doneCount());
  readonly overdueCount = computed(() => {
    const today = daysFromToday(0);
    return this._tasks().filter(t => t.status !== 'done' && t.dueDate < today).length;
  });
  readonly completion = computed(() => (this.total() === 0 ? 0 : this.doneCount() / this.total()));

  load(): void {
    this._tasks.set(SAMPLE_TASKS.map(t => ({ ...t })));
  }

  setSearch(term: string): void {
    this._search.set(term);
  }

  select(id: number | null): void {
    this._selectedId.set(id);
  }

  add(draft: Omit<Task, 'id'>): Task {
    const id = Math.max(0, ...this._tasks().map(t => t.id)) + 1;
    const task: Task = { ...draft, id };
    this._tasks.update(list => [...list, task]);
    return task;
  }

  update(changed: Task): void {
    this._tasks.update(list => list.map(t => (t.id === changed.id ? { ...changed } : t)));
  }

  setStatus(id: number, status: TaskStatus): void {
    this._tasks.update(list => list.map(t => (t.id === id ? { ...t, status } : t)));
  }

  remove(id: number): void {
    this._tasks.update(list => list.filter(t => t.id !== id));
    if (this._selectedId() === id) {
      this._selectedId.set(null);
    }
  }
}
