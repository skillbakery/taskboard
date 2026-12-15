import { Component, input } from '@angular/core';

/** One reusable metric tile. The parent supplies a different label and value per instance. */
@Component({
  selector: 'app-summary-tile',
  templateUrl: './summary-tile.html',
  styleUrl: './summary-tile.css'
})
export class SummaryTile {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
}
