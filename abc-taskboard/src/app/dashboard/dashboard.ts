import { Component, DestroyRef, OnInit, effect, inject } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SummaryTile } from '../summary-tile/summary-tile';
import { Panel } from '../shared/panel/panel';
import { TaskList } from '../features/tasks/task-list/task-list';
import { TaskDetail } from '../features/tasks/task-detail/task-detail';
import { TaskService } from '../core/services/task-service';

@Component({
  selector: 'app-dashboard',
  imports: [SummaryTile, Panel, TaskList, TaskDetail, PercentPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  protected readonly svc = inject(TaskService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    effect(() => console.log(`Open tasks: ${this.svc.openCount()}`));
  }

  ngOnInit(): void {
    this.reload();
  }

  protected reload(simulateFailure = false): void {
    this.svc.load(simulateFailure)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ error: () => { /* message already stored in svc.errorMessage */ } });
  }

  protected onSearch(event: Event): void {
    this.svc.setSearch((event.target as HTMLInputElement).value);
  }
}
