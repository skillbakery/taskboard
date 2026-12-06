import { Component } from '@angular/core';

/** Lab 2: three hard-coded tiles. Lab 4 binds them to computed signals;
 *  Lab 5 turns this into one reusable tile with input() label and value. */
@Component({
  selector: 'app-summary-tile',
  templateUrl: './summary-tile.html',
  styleUrl: './summary-tile.css'
})
export class SummaryTile {
  protected readonly total = 8;
  protected readonly open = 5;
  protected readonly done = 3;
}
