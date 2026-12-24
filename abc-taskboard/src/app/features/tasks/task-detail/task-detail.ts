import { Component, OnDestroy, OnInit, computed, inject, input, linkedSignal } from '@angular/core';
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StatusPicker } from '../status-picker/status-picker';
import { DueStatusPipe } from '../../../shared/pipes/due-status-pipe';
import { TaskService } from '../../../core/services/task-service';
import { AccessService } from '../../../core/services/access-service';

/** Routed page for /tasks/:id. The :id param arrives as an input (withComponentInputBinding). */
@Component({
  selector: 'app-task-detail',
  imports: [StatusPicker, DatePipe, TitleCasePipe, UpperCasePipe, DueStatusPipe, RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail implements OnInit, OnDestroy {
  readonly id = input.required<string>();
  protected readonly svc = inject(TaskService);
  protected readonly access = inject(AccessService);
  protected readonly task = computed(() => this.svc.tasks().find(t => t.id === Number(this.id())));
  protected readonly status = linkedSignal(() => this.task()?.status ?? 'todo');

  ngOnInit(): void {
    console.log(`TaskDetail init for route id ${this.id()}`);
  }

  ngOnDestroy(): void {
    console.log('TaskDetail destroyed');
  }

  protected save(id: number): void {
    this.svc.setStatus(id, this.status());
  }
}
