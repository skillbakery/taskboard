import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { TasksPage } from './features/tasks/tasks-page/tasks-page';
import { TaskDetail } from './features/tasks/task-detail/task-detail';
import { TaskForm } from './features/tasks/task-form/task-form';
import { NotFound } from './not-found/not-found';
import { canManageGuard } from './core/guards/can-manage-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard, title: 'Dashboard | TaskBoard' },
  { path: 'tasks', component: TasksPage, title: 'Tasks | TaskBoard' },
  // 'tasks/new' must come before 'tasks/:id' or "new" would be read as an id.
  { path: 'tasks/new', component: TaskForm, canActivate: [canManageGuard], title: 'New task | TaskBoard' },
  { path: 'tasks/:id', component: TaskDetail, title: 'Task | TaskBoard' },
  { path: 'tasks/:id/edit', component: TaskForm, canActivate: [canManageGuard], title: 'Edit task | TaskBoard' },
  { path: '**', component: NotFound, title: 'Not found | TaskBoard' }
];
