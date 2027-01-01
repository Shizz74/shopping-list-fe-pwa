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
    path: 'nowa-lista',
    loadComponent: () =>
      import('./lists/add-list/add-list/add-list.component').then(
        (m) => m.AddListComponent,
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
    path: 'kategorie',
    loadComponent: () =>
      import('./category/category.component').then(
        (m) => m.CategoryComponent,
      ),
  },
  {
    path: 'nowa-kategoria',
    loadComponent: () =>
      import('./category/add-category/add-category.component').then(
        (m) => m.AddCategoryComponent,
      ),
  },
  {
    path: 'kategoria-edycja/:id',
    loadComponent: () =>
      import('./category/edit-category/edit-category.component').then(
        (m) => m.EditCategoryComponent,
      ),
  },
  {
    path: 'produkty',
    loadComponent: () =>
      import('./product/product.component').then(
        (m) => m.ProductComponent,
      ),
  },
  {
    path: 'nowy-produkt',
    loadComponent: () =>
      import('./product/add-product/add-product.component').then(
        (m) => m.AddProductComponent,
      ),
  },
  {
    path: 'produkt-edycja/:id',
    loadComponent: () =>
      import('./product/edit-product/edit-product.component').then(
        (m) => m.EditProductComponent,
      ),
  },
];
