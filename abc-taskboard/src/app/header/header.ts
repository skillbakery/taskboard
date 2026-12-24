import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AccessService } from '../core/services/access-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  protected readonly appName = 'TaskBoard';
  protected readonly company = 'ABC Corp';
  protected readonly access = inject(AccessService);

  protected toggle(event: Event): void {
    this.access.setCanManage((event.target as HTMLInputElement).checked);
  }
}
