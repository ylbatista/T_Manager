
interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

interface DropdownItem {
  label: string;
  icon: string;
  // action: () => void;
  route: string;
}


export const menuItems: MenuItem[] = [
  { label: 'Inicio', route: '/home', icon: 'home' },
  { label: 'Perfil', route: '/profile', icon: 'person' },
  { label: 'Configuración', route: '/settings', icon: 'settings' },
  { label: 'Mensajes', route: '/messages', icon: 'mail' },
  { label: 'Estadísticas', route: '/stats', icon: 'bar_chart' },
];

export const dropdownItems: DropdownItem[] = [
  { label: 'Opción 1', icon: 'star', route: '/prueba'  },
  { label: 'Opción 2', icon: 'favorite', route: '/prueba1'  },
  { label: 'Opción 3', icon: 'info', route: '/prueba2'  },
];
