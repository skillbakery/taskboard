import { Task } from './task';
import { daysFromToday } from './dates';

/** Eight sample tasks for ABC Corp. Due dates are relative to today, so some are always overdue. */
export const SAMPLE_TASKS: Task[] = [
  { id: 1, title: 'Prepare onboarding pack', description: 'Collect laptop, badge and welcome guide for the new analyst.', status: 'todo', priority: 'high', dueDate: daysFromToday(3) },
  { id: 2, title: 'Renew software licences', description: 'Confirm seat counts with finance and renew the design tool licences.', status: 'in-progress', priority: 'medium', dueDate: daysFromToday(-2) },
  { id: 3, title: 'Book quarterly review room', description: 'Reserve the large meeting room and order refreshments.', status: 'done', priority: 'low', dueDate: daysFromToday(-5) },
  { id: 4, title: 'Fix login page typo', description: 'The sign-in button label is misspelled on the staff portal.', status: 'todo', priority: 'medium', dueDate: daysFromToday(0) },
  { id: 5, title: 'Draft customer survey', description: 'Write ten questions for the service satisfaction survey.', status: 'in-progress', priority: 'high', dueDate: daysFromToday(7) },
  { id: 6, title: 'Archive old project files', description: 'Move completed project folders to the archive drive.', status: 'todo', priority: 'low', dueDate: daysFromToday(14) },
  { id: 7, title: 'Update security training', description: 'Refresh the phishing module with this year\'s examples.', status: 'done', priority: 'high', dueDate: daysFromToday(-1) },
  { id: 8, title: 'Order team laptops', description: 'Request quotes for six replacement laptops for the support team.', status: 'todo', priority: 'high', dueDate: daysFromToday(-3) }
];
