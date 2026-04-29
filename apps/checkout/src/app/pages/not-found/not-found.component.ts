import { Component } from '@angular/core';

@Component({
	selector: 'app-not-found',
	standalone: true,
	template: `
		<div
			style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        gap: 16px;
        font-family: 'Urbanist', system-ui;
        color: #191c1f;
        text-align: center;
        padding: 24px;
      "
		>
			<p style="font-size: 80px; font-weight: 500; letter-spacing: -2px; line-height: 1;">404</p>
			<p style="font-size: 20px; color: #505a63; letter-spacing: 0.24px;">Página no encontrada</p>
		</div>
	`,
})
export class NotFoundComponent {}
