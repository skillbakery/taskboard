import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from '../../models/task';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Turns an ISO due date into a friendly label: "Overdue", "Due today", "Due in N days".
 *  Pure (the default): Angular re-runs it only when dueDate or status changes. */
@Pipe({ name: 'dueStatus' })
export class DueStatusPipe implements PipeTransform {
  transform(dueDate: string, status?: TaskStatus): string {
    if (status === 'done') {
      return 'Completed';
    }
    const [y, m, d] = dueDate.split('-').map(Number);
    const due = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((due.getTime() - today.getTime()) / MS_PER_DAY);
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due tomorrow';
    return `Due in ${days} days`;
  }
}
