import { Routes } from '@angular/router';


export const NewPagesRoutes: Routes = [

  {
    path: 'tareas',
    loadComponent: () => import('./tasks/tasks.component'),
  },

  {
    path: 'estimaciones',
    loadComponent: () => import('./estimaciones/estimaciones.component'),
  },

  {
    path: 'tickets',
    loadComponent: () => import('./tickets/tickets.component'),
  },

  {
    path: 'proyectos',
    loadComponent: () => import('./proyects/proyects.component'),
  },

  {
    path: 'ftp',
    loadComponent: () => import('./ftp/ftp.component'),
  },

  {
    path: 'incidencias',
    loadComponent: () => import('./incidencias/incidencias.component'),
  },

  {
    path: 'capacitaciones',
    loadComponent: () => import('./capacitaciones/capacitaciones.component'),
  },


];
