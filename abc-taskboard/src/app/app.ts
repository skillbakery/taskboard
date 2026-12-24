import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Header } from './header/header';
import { TaskService } from './core/services/task-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly svc = inject(TaskService);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.reload();
  }

  // Loading now happens once for the whole app, so every routed page has data.
  protected reload(): void {
    this.svc.load().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ error: () => {} });
  }
}
