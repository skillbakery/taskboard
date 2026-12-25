/** The three workflow states a task can be in. */
export type TaskStatus = 'todo' | 'in-progress' | 'done';

/** How urgent a task is. */
export type TaskPriority = 'low' | 'medium' | 'high';

/** One unit of work on the ABC Corp TaskBoard. */
export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  /** ISO calendar date (yyyy-mm-dd). */
  dueDate: string;
  /** Optional: the user responsible. Absent or null means unassigned. */
  assigneeId?: number | null;
}
