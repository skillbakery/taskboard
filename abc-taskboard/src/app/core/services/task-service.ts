import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  Observable, catchError, debounceTime, distinctUntilChanged, map, of, switchMap, tap, throwError
} from 'rxjs';
import { Task, TaskStatus } from '../../models/task';
import { daysFromToday } from '../../models/dates';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  // Never hard-code a server address: it comes from the environment file.
  private readonly baseUrl = `${environment.apiUrl}/tasks`;

  private readonly _tasks = signal<Task[]>([]);
  private readonly _search = signal('');
  private readonly _isLoading = signal(false);
  private readonly _errorMessage = signal<string | null>(null);

  readonly tasks = this._tasks.asReadonly();
  readonly search = this._search.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly errorMessage = this._errorMessage.asReadonly();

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
  readonly total = computed(() => this._tasks().length);
  readonly doneCount = computed(() => this._tasks().filter(t => t.status === 'done').length);
  readonly openCount = computed(() => this.total() - this.doneCount());
  readonly overdueCount = computed(() => {
    const today = daysFromToday(0);
    return this._tasks().filter(t => t.status !== 'done' && t.dueDate < today).length;
  });
  readonly completion = computed(() => (this.total() === 0 ? 0 : this.doneCount() / this.total()));

  /** GET /tasks */
  load(): Observable<Task[]> {
    this._isLoading.set(true);
    this._errorMessage.set(null);
    return this.http.get<Task[]>(this.baseUrl).pipe(
      tap(tasks => {
        this._tasks.set(tasks);
        this._isLoading.set(false);
      }),
      catchError(err => this.fail(err))
    );
  }

  setSearch(term: string): void {
    this._search.set(term);
  }

  clearError(): void {
    this._errorMessage.set(null);
  }

  /** POST /tasks — the server assigns the id. */
  add(draft: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, draft).pipe(
      tap(created => this._tasks.update(list => [...list, created])),
      catchError(err => this.fail(err))
    );
  }

  /** PUT /tasks/:id — replaces the whole task. */
  update(changed: Task): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${changed.id}`, changed).pipe(
      tap(saved => this._tasks.update(list => list.map(t => (t.id === saved.id ? saved : t)))),
      catchError(err => this.fail(err))
    );
  }

  setStatus(id: number, status: TaskStatus): Observable<Task> {
    const current = this._tasks().find(t => t.id === id);
    if (!current) {
      return throwError(() => new Error(`Task ${id} is not loaded`));
    }
    return this.update({ ...current, status });
  }

  /** DELETE /tasks/:id */
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this._tasks.update(list => list.filter(t => t.id !== id))),
      catchError(err => this.fail(err))
    );
  }

  /** GET /tasks?q=term — json-server's full-text search; returns matching ids. */
  private searchTasks(term: string): Observable<number[] | null> {
    if (!term) {
      return of(null);
    }
    return this.http.get<Task[]>(this.baseUrl, { params: { q: term } }).pipe(
      map(tasks => tasks.map(t => t.id)),
      catchError(() => of(null))
    );
  }

  private fail(err: unknown): Observable<never> {
    this._errorMessage.set(this.describe(err));
    this._isLoading.set(false);
    return throwError(() => err);
  }

  /** A user-readable message instead of a raw HTTP error. */
  private describe(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return 'Cannot reach the TaskBoard API. Is json-server running on port 3000?';
      }
      if (err.status === 404) {
        return 'That task no longer exists.';
      }
      return `The server answered ${err.status} ${err.statusText}. Please try again.`;
    }
    return 'Something went wrong. Please try again.';
  }
}
