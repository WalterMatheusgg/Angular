import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PostDetail } from './pages/post-detail/post-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Início | EntreLinhas' },
  { path: 'post/:slug', component: PostDetail },
  { path: '**', component: NotFound, title: 'Página não encontrada | EntreLinhas' }
];
