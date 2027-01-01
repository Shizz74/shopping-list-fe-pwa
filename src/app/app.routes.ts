import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/listy', pathMatch: 'full' },
  {
    path: 'listy',
    loadComponent: () =>
      import('./lists/lists.component').then(
        (m) => m.ListsComponent,
      ),
  },
  {
    path: 'lista-edycja/:id',
    loadComponent: () =>
      import('./lists/edit-list/edit-list/edit-list.component').then(
        (m) => m.EditListComponent,
      ),
  },
  {
    path: 'do-wyslania',
    loadComponent: () =>
      import('./pending/pending.component').then(
        (m) => m.PendingComponent,
      ),
  },
  {
    // One component for all of them: on a computer they are side by side
    path: '',
    loadComponent: () =>
      import('./catalog/catalog.component').then(
        (m) => m.CatalogComponent,
      ),
    children: [
      { path: 'produkty', children: [], data: { view: 'products' } },
      { path: 'nowy-produkt', children: [], data: { view: 'product' } },
      { path: 'produkt-edycja/:id', children: [], data: { view: 'product' } },
      { path: 'kategorie', children: [], data: { view: 'categories' } },
      { path: 'nowa-kategoria', children: [], data: { view: 'category' } },
      { path: 'kategoria-edycja/:id', children: [], data: { view: 'category' } },
    ],
  },
  { path: '**', redirectTo: '/listy' },
];
