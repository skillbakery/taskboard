import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  protected readonly appName = 'TaskBoard';
  protected readonly company = 'ABC Corp';
}
