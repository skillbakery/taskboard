import { Injectable, computed, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  Observable, debounceTime, delay, distinctUntilChanged, map, of, switchMap, tap, throwError, timer
} from 'rxjs';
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

  private readonly _isLoading = signal(false);
  private readonly _errorMessage = signal<string | null>(null);

  // Components get read-only views.
  readonly tasks = this._tasks.asReadonly();
  readonly search = this._search.asReadonly();
  readonly selectedId = this._selectedId.asReadonly();

  readonly isLoading = this._isLoading.asReadonly();
  readonly errorMessage = this._errorMessage.asReadonly();

  // Signal -> stream -> debounced lookup -> back to a signal for the template.
  // null means "no search term: show everything".
  private readonly matchingIds = toSignal(
    toObservable(this._search).pipe(
      debounceTime(300),
      map(term => term.trim().toLowerCase()),
      distinctUntilChanged(),
      tap(term => console.log(`Searching for "${term}"`)),
      switchMap(term => this.searchTasks(term))
    ),
    { initialValue: null as number[] | null }
  );

  readonly filtered = computed(() => {
    const ids = this.matchingIds();
    const list = this._tasks();
    return ids === null ? list : list.filter(t => ids.includes(t.id));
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

  /** Asynchronous load. Returns a cold Observable: nothing happens until someone subscribes. */
  load(simulateFailure = false): Observable<Task[]> {
    this._isLoading.set(true);
    this._errorMessage.set(null);
    const source$: Observable<Task[]> = simulateFailure
      ? timer(600).pipe(switchMap(() => throwError(() => new Error('Could not load tasks. Please try again.'))))
      : of(SAMPLE_TASKS.map(t => ({ ...t }))).pipe(delay(600));

    return source$.pipe(
      tap({
        next: tasks => {
          this._tasks.set(tasks);
          this._isLoading.set(false);
        },
        error: (err: Error) => {
          this._errorMessage.set(err.message);
          this._isLoading.set(false);
        }
      })
    );
  }

  /** Simulated server-side search: returns matching ids after a short delay. */
  private searchTasks(term: string): Observable<number[] | null> {
    if (!term) {
      return of(null);
    }
    const ids = this._tasks()
      .filter(t => t.title.toLowerCase().includes(term))
      .map(t => t.id);
    return of(ids).pipe(delay(150));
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
