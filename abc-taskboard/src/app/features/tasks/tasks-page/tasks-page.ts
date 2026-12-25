import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskList } from '../task-list/task-list';
import { Spinner } from '../../../shared/spinner/spinner';
import { Panel } from '../../../shared/panel/panel';
import { TaskService } from '../../../core/services/task-service';
import { AccessService } from '../../../core/services/access-service';

@Component({
  selector: 'app-tasks-page',
  imports: [Spinner, TaskList, Panel, RouterLink],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.css'
})
export class TasksPage {
  protected readonly svc = inject(TaskService);
  protected readonly access = inject(AccessService);

  protected onSearch(event: Event): void {
    this.svc.setSearch((event.target as HTMLInputElement).value);
  }
}
