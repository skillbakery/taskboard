/** Returns the local calendar date `days` from today as an ISO string (yyyy-mm-dd).
 *  Sample data is always relative to today, so overdue and upcoming tasks stay meaningful. */
export function daysFromToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}
