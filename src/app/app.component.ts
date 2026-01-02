import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layouts/sidebar/sidebar.component';
import { HeaderComponent } from './layouts/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AppComponent {
  title = 'tail_side_bar_17';

  isSidebarExpanded = true;

  toggleSidebar() {
    this.isSidebarExpanded = !this.isSidebarExpanded;
  }

  onClickOutside() {
    if (this.isSidebarExpanded) {
      this.isSidebarExpanded = false;
    }
  }
}
