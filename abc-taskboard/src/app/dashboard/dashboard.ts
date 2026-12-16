import { Component, OnInit, effect, inject } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { SummaryTile } from '../summary-tile/summary-tile';
import { Panel } from '../shared/panel/panel';
import { TaskList } from '../features/tasks/task-list/task-list';
import { TaskDetail } from '../features/tasks/task-detail/task-detail';
import { TaskService } from '../core/services/task-service';

/** Still the page container, but the state now lives in TaskService. */
@Component({
  selector: 'app-dashboard',
  imports: [SummaryTile, Panel, TaskList, TaskDetail, PercentPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  protected readonly svc = inject(TaskService);

  constructor() {
    effect(() => console.log(`Open tasks: ${this.svc.openCount()}`));
  }

  ngOnInit(): void {
    this.svc.load();
  }

  protected onSearch(event: Event): void {
    this.svc.setSearch((event.target as HTMLInputElement).value);
  }
}
