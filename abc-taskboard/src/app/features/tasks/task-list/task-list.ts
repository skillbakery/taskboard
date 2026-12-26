import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormField, form, required } from '@angular/forms/signals';
import { TaskCard } from '../task-card/task-card';
import { Task, TaskPriority, TaskStatus } from '../../../models/task';
import { TaskService } from '../../../core/services/task-service';

interface TaskFilter {
  status: 'all' | TaskStatus;
  priority: 'all' | TaskPriority;
}

@Component({
  selector: 'app-task-list',
  imports: [TaskCard, FormField],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  protected readonly svc = inject(TaskService);
  private readonly router = inject(Router);
  readonly limit = input<number | null>(null);

  // Signal form: the model is a signal; the schema declares its validation rules.
  protected readonly filterModel = signal<TaskFilter>({ status: 'all', priority: 'all' });
  protected readonly filterForm = form(this.filterModel, path => {
    required(path.status, { message: 'Choose a status or All' });
    required(path.priority, { message: 'Choose a priority or All' });
  });

  protected readonly visible = computed<Task[]>(() => {
    const { status, priority } = this.filterModel();
    const n = this.limit();
    const list = this.svc.filtered().filter(
      t => (status === 'all' || t.status === status) && (priority === 'all' || t.priority === priority)
    );
    return n === null ? list : list.filter(t => t.status !== 'done').slice(0, n);
  });

  protected clearFilters(): void {
    this.filterModel.set({ status: 'all', priority: 'all' });
  }

  protected complete(id: number): void {
    this.svc.setStatus(id, 'done').subscribe({ error: () => {} });
  }

  protected open(id: number): void {
    this.router.navigate(['/tasks', id]);
  }
}
