import { Routes } from '@angular/router';

import { Home } from './home/home';
import { About } from './about/about';
import { Menu } from './menu/menu';
import { Reviews } from './reviews/reviews';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'menu', component: Menu },
  { path: 'reviews', component: Reviews },
  { path: 'contact', component: Contact }
];