import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full'
  },

  {
    path: 'books',
    loadComponent: () => import('./pages/search/search')
      .then(m => m.Search)
  },
  {
    path: 'books/:id',
    loadComponent: () => import('./pages/book-detail/book-detail')
      .then(m => m.BookDetail)
  },
  {
    path: 'list',
  loadComponent:() => import ('./pages/reading-list/reading-list')
    .then(m => m.ReadingList)
  },
  {
    path: 'list/new/:bookId',
    loadComponent: () => import('./pages/reading-list-form/reading-list-form')
      .then (m => m.ReadingListForm)
  },
  {
    path: 'list/:id/edit',
    loadComponent:() => import ('./pages/reading-list-form/reading-list-form')
      .then (m => m.ReadingListForm)
  },
  {
    path: '**',
    loadComponent:() => import('./pages/not-found/not-found')
      .then (m => m.NotFound)
  }

];
