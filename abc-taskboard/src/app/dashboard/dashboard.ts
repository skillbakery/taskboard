import { Component, effect, inject } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SummaryTile } from '../summary-tile/summary-tile';
import { Spinner } from '../shared/spinner/spinner';
import { Panel } from '../shared/panel/panel';
import { TaskList } from '../features/tasks/task-list/task-list';
import { TaskService } from '../core/services/task-service';

@Component({
  selector: 'app-dashboard',
  imports: [Spinner, SummaryTile, Panel, TaskList, PercentPipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  protected readonly svc = inject(TaskService);

  constructor() {
    effect(() => console.log(`Open tasks: ${this.svc.openCount()}`));
  }
}
