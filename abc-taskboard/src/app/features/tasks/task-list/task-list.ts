import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TaskCard } from '../task-card/task-card';
import { Task } from '../../../models/task';
import { TaskService } from '../../../core/services/task-service';

@Component({
  selector: 'app-task-list',
  imports: [TaskCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  protected readonly svc = inject(TaskService);
  private readonly router = inject(Router);
  /** Optional: show a subset (the dashboard shows the next few open tasks). */
  readonly limit = input<number | null>(null);

  protected readonly visible = computed<Task[]>(() => {
    const list = this.svc.filtered();
    const n = this.limit();
    return n === null ? list : list.filter(t => t.status !== 'done').slice(0, n);
  });

  protected complete(id: number): void {
    // HTTP Observables complete after one response, so this subscription ends by itself.
    this.svc.setStatus(id, 'done').subscribe({ error: () => {} });
  }

  protected open(id: number): void {
    // Navigating in code with the Router service.
    this.router.navigate(['/tasks', id]);
  }
}
