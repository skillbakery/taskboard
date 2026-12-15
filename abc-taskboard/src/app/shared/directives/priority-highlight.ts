import { Directive, computed, input, signal } from '@angular/core';
import { TaskPriority } from '../../models/task';

const COLORS: Record<TaskPriority, string> = { high: '#e84c22', medium: '#e8a63a', low: '#9e9e9e' };

/** Usage: <article [appPriorityHighlight]="task.priority">
 *  Sets a coloured left border from the priority and lifts the host on mouseenter. */
@Directive({
  selector: '[appPriorityHighlight]',
  host: {
    '[style.borderLeft]': '"6px solid " + color()',
    '[style.boxShadow]': 'hovered() ? "0 6px 16px rgb(0 0 0 / 25%)" : null',
    '[style.transition]': '"box-shadow 150ms ease"',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)'
  }
})
export class PriorityHighlight {
  readonly priority = input.required<TaskPriority>({ alias: 'appPriorityHighlight' });
  protected readonly hovered = signal(false);
  protected readonly color = computed(() => COLORS[this.priority()]);
}
