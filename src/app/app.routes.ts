import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.HomeComponent)
  },

  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.About)
  },

  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects').then(m => m.Projects)
  },

  {
    path: 'projects/neoarchiveai',
    loadComponent: () =>
      import('./pages/projects/neoarchiveai/neoarchiveai').then(
        m => m.Neoarchiveai
      )
  },

  {
  path: 'projects/neoarchiveai/install',
  loadComponent: () =>
    import('./pages/projects/neoarchiveinstall/neoarchiveinstall').then(
      m => m.Neoarchiveinstall
    )
},

  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then(m => m.Contact)
  }
];