import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'wishlist',
    pathMatch: 'full'
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./pages/wishlist/wishlist.component')
      .then(m => m.WishlistComponent)
  },
  {
    path: 'goal-setting',
    loadComponent: () => import('./pages/goal-setting/goal-setting.component')
      .then(m => m.GoalSettingComponent)
  },
  {
    path: '**',
    redirectTo: 'wishlist'
  }
];
