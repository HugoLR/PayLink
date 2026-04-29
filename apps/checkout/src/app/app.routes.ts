import type { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: 'pay/:id',
		loadComponent: () =>
			import('./pages/checkout/checkout.component').then((m) => m.CheckoutComponent),
	},
	{
		path: '**',
		loadComponent: () =>
			import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
	},
];
