// Generates db.json for json-server with due dates relative to TODAY,
// so overdue / due-today / upcoming tasks stay meaningful whenever the lab is run.
// Usage: npm run make-db   (or: node scripts/make-db.mjs)
import { writeFileSync } from 'node:fs';

function daysFromToday(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

const users = [
  { id: 1, name: 'Priya Shah', email: 'priya.shah@abccorp.example', role: 'admin' },
  { id: 2, name: 'Daniel Kim', email: 'daniel.kim@abccorp.example', role: 'member' },
  { id: 3, name: 'Maria Lopez', email: 'maria.lopez@abccorp.example', role: 'member' }
];

const t = (id, title, description, status, priority, due, assigneeId) =>
  ({ id, title, description, status, priority, dueDate: daysFromToday(due), assigneeId });

const tasks = [
  t(1, 'Prepare onboarding pack', 'Collect laptop, badge and welcome guide for the new analyst.', 'todo', 'high', 3, 2),
  t(2, 'Renew software licences', 'Confirm seat counts with finance and renew the design tool licences.', 'in-progress', 'medium', -2, 1),
  t(3, 'Book quarterly review room', 'Reserve the large meeting room and order refreshments.', 'done', 'low', -5, 3),
  t(4, 'Fix login page typo', 'The sign-in button label is misspelled on the staff portal.', 'todo', 'medium', 0, 2),
  t(5, 'Draft customer survey', 'Write ten questions for the service satisfaction survey.', 'in-progress', 'high', 7, 3),
  t(6, 'Archive old project files', 'Move completed project folders to the archive drive.', 'todo', 'low', 14, null),
  t(7, 'Update security training', 'Refresh the phishing module with current examples.', 'done', 'high', -1, 1),
  t(8, 'Order team laptops', 'Request quotes for six replacement laptops for the support team.', 'todo', 'high', -3, 2)
];

writeFileSync(new URL('../db.json', import.meta.url), JSON.stringify({ tasks, users }, null, 2) + '\n');
console.log(`db.json written: ${tasks.length} tasks, ${users.length} users`);
