import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** PLACEHOLDER — Lab 11 builds the real reactive form inside this component. */
@Component({
  selector: 'app-task-form',
  imports: [RouterLink],
  template: `
    <section>
      <h2>{{ mode() === 'edit' ? 'Edit task ' + id() : 'New task' }}</h2>
      <p>The task form is built in Lab 11.</p>
      <a routerLink="/tasks">Back to tasks</a>
    </section>
  `
})
export class TaskForm {
  readonly id = input<string>();
  protected readonly mode = computed(() => (this.id() ? 'edit' : 'new'));
}
