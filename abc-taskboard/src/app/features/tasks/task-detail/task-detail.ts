import { Component, OnDestroy, OnInit, inject, linkedSignal } from '@angular/core';
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { StatusPicker } from '../status-picker/status-picker';
import { DueStatusPipe } from '../../../shared/pipes/due-status-pipe';
import { TaskService } from '../../../core/services/task-service';

@Component({
  selector: 'app-task-detail',
  imports: [StatusPicker, DatePipe, TitleCasePipe, UpperCasePipe, DueStatusPipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail implements OnInit, OnDestroy {
  protected readonly svc = inject(TaskService);
  protected readonly status = linkedSignal(() => this.svc.selected()?.status ?? 'todo');

  ngOnInit(): void {
    console.log(`TaskDetail init for task ${this.svc.selectedId()}`);
  }

  ngOnDestroy(): void {
    console.log('TaskDetail destroyed');
  }

  protected save(id: number): void {
    this.svc.setStatus(id, this.status());
  }
}
