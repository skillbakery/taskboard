import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, httpResource } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { Task, TaskPriority, TaskStatus } from '../../../models/task';
import { User } from '../../../models/user';
import { daysFromToday } from '../../../models/dates';
import { notInPast } from '../../../shared/validators/not-in-past';
import { TaskService } from '../../../core/services/task-service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm implements OnInit {
  /** Present on /tasks/:id/edit, absent on /tasks/new. */
  readonly id = input<string>();
  protected readonly mode = computed(() => (this.id() ? 'edit' : 'new'));

  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly http = inject(HttpClient);
  private readonly svc = inject(TaskService);
  private readonly router = inject(Router);

  protected readonly users = httpResource<User[]>(() => `${environment.apiUrl}/users`);
  protected readonly saving = signal(false);

  // A typed reactive form: every control's value type is inferred.
  protected readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', Validators.maxLength(500)],
    status: this.fb.control<TaskStatus>('todo'),
    priority: this.fb.control<TaskPriority>('medium'),
    dueDate: [daysFromToday(7), [Validators.required, notInPast]],
    assigneeId: this.fb.control<number | null>(null)
  });

  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.http.get<Task>(`${environment.apiUrl}/tasks/${id}`).subscribe({
        next: task => this.form.patchValue({ ...task, assigneeId: task.assigneeId ?? null }),
        error: () => this.router.navigate(['/tasks'])
      });
    }
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const value = this.form.getRawValue();
    const id = this.id();
    const save$ = id ? this.svc.update({ ...value, id: Number(id) }) : this.svc.add(value);
    save$.subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: () => this.saving.set(false)
    });
  }

  protected resetForm(): void {
    this.form.reset(); // back to the initial values above
  }

  protected cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
