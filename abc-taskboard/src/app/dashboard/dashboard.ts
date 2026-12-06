import { Component } from '@angular/core';
import { SummaryTile } from '../summary-tile/summary-tile';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-dashboard',
  imports: [SummaryTile, TaskCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  protected readonly heading = 'Dashboard';
}
