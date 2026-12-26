import { AbstractControl, ValidationErrors } from '@angular/forms';
import { daysFromToday } from '../../models/dates';

/** Custom validator: a due date may be today or later, never in the past.
 *  ISO yyyy-mm-dd strings compare correctly as text. */
export function notInPast(control: AbstractControl<string>): ValidationErrors | null {
  const value = control.value;
  if (!value) {
    return null; // leave "empty" to Validators.required
  }
  return value < daysFromToday(0) ? { pastDate: { min: daysFromToday(0), actual: value } } : null;
}
