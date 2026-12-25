import { Component, OnDestroy, OnInit, computed, inject, input, linkedSignal } from '@angular/core';
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { StatusPicker } from '../status-picker/status-picker';
import { Spinner } from '../../../shared/spinner/spinner';
import { DueStatusPipe } from '../../../shared/pipes/due-status-pipe';
import { TaskService } from '../../../core/services/task-service';
import { AccessService } from '../../../core/services/access-service';
import { Task } from '../../../models/task';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-task-detail',
  imports: [StatusPicker, Spinner, DatePipe, TitleCasePipe, UpperCasePipe, DueStatusPipe, RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail implements OnInit, OnDestroy {
  readonly id = input.required<string>();
  protected readonly svc = inject(TaskService);
  protected readonly access = inject(AccessService);
  private readonly router = inject(Router);

  // Declarative, read-only loading: re-requests whenever id() changes.
  protected readonly taskRes = httpResource<Task>(() => `${environment.apiUrl}/tasks/${this.id()}`);

  protected readonly notFound = computed(
    () => (this.taskRes.error() as HttpErrorResponse | undefined)?.status === 404
  );

  protected readonly status = linkedSignal(() => this.taskRes.value()?.status ?? 'todo');

  ngOnInit(): void {
    console.log(`TaskDetail init for route id ${this.id()}`);
  }

  ngOnDestroy(): void {
    console.log('TaskDetail destroyed');
  }

  protected save(id: number): void {
    this.svc.setStatus(id, this.status()).subscribe({
      next: () => this.taskRes.reload(),
      error: () => { }
    });
  }

  protected remove(task: Task): void {
    if (!confirm(`Delete "${task.title}"?`)) {
      return; // Lab 12 replaces confirm() with a Material dialog.
    }
    this.svc.remove(task.id).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: () => { }
    });
  }
}
