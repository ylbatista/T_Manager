import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

interface DropdownItem {
  label: string;
  icon: string;
  action: () => void;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule, RouterModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  @Input() isExpanded = true;
  @Output() toggleSidebarEvent = new EventEmitter<void>();
  @Output() clickOutside = new EventEmitter<void>();

  isDropdownOpen = false;

  menuItems: MenuItem[] = [
    { label: 'Inicio', route: '/home', icon: 'home' },
    { label: 'Tareas', route: '/pages/tareas', icon: 'assignment' },
    { label: 'Estimaciones', route: '/pages/estimaciones', icon: 'timeline' },
    { label: 'Tickets', route: '/pages/tickets', icon: 'confirmation_number' },
    { label: 'Proyectos', route: '/projects', icon: 'folder' },
    { label: 'Ftp', route: '/ftp', icon: 'cloud_upload' },
    { label: 'Incidencias', route: '/incidents', icon: 'warning' },
    { label: 'Reunión/Capacitación', route: '/training', icon: 'group' },
    { label: 'Perfil', route: '/profile', icon: 'person' },
    { label: 'Configuración', route: '/settings', icon: 'settings' },
    { label: 'Mensajes', route: '/messages', icon: 'mail' },
    { label: 'Estadísticas', route: '/stats', icon: 'bar_chart' },
  ];


  dropdownItems: DropdownItem[] = [
    { label: 'Opción 1', icon: 'star', action: () => this.handleDropdownAction('Opción 1') },
    { label: 'Opción 2', icon: 'favorite', action: () => this.handleDropdownAction('Opción 2') },
    { label: 'Opción 3', icon: 'info', action: () => this.handleDropdownAction('Opción 3') },
  ];

  constructor(private router: Router) {}

  toggleSidebar() {
    this.toggleSidebarEvent.emit();
  }

  onMenuItemClick() {
    if (this.isExpanded) {
      this.toggleSidebar();
    }
  }

  expandOnHover() {
    if (!this.isExpanded) {
      this.isExpanded = true;
    }
  }

  collapseOnLeave() {
    if (this.isExpanded && !this.isInitiallyExpanded) {
      this.isExpanded = false;
      this.isDropdownOpen = false;
    }
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  handleDropdownAction(option: string) {
    console.log(`Acción seleccionada: ${option}`);
    // Aquí puedes implementar la lógica específica para cada opción
    this.isDropdownOpen = false;
  }

  private isInitiallyExpanded = true;

  @Input() set expanded(value: boolean) {
    this.isExpanded = value;
    this.isInitiallyExpanded = value;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('app-sidebar')) {
      this.clickOutside.emit();
      this.isDropdownOpen = false;
    }
  }

  // Define la función `trackByLabel` para usar en el *ngFor
  trackByLabel(index: number, item: any): string {
    return item.label;
  }
}
