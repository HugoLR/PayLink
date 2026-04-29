import type { OnInit } from '@angular/core';
import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import type { Stripe, StripeElements } from '@stripe/stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { PaymentLinksService } from '../../core/services/payment-links.service';
import { PaymentsService } from '../../core/services/payments.service';
import type { PaymentLink } from '../../core/types/payment-link';
import { environment } from '../../../environments/environment';

type CheckoutState = 'loading' | 'error' | 'paid' | 'form' | 'processing' | 'success';

@Component({
	selector: 'app-checkout',
	standalone: true,
	imports: [CommonModule, MatProgressSpinnerModule],
	templateUrl: './checkout.component.html',
	styleUrl: './checkout.component.scss',
})
export class CheckoutComponent implements OnInit {
	private route = inject(ActivatedRoute);
	private linksService = inject(PaymentLinksService);
	private paymentsService = inject(PaymentsService);

	linkData = signal<PaymentLink | null>(null);
	state = signal<CheckoutState>('loading');
	errorMessage = signal('');

	formatAmount = computed(() => {
		const link = this.linkData();
		if (!link) {
			return '';
		}
		return new Intl.NumberFormat('es-MX', {
			style: 'currency',
			currency: link.currency,
		}).format(link.amount / 100);
	});

	private stripe: Stripe | null = null;
	private elements: StripeElements | null = null;
	private linkId = '';

	ngOnInit(): void {
		this.linkId = this.route.snapshot.paramMap.get('id') ?? '';

		this.linksService.getLink(this.linkId).subscribe({
			next: (link) => {
				this.linkData.set(link);

				if (link.status === 'paid') {
					this.state.set('paid');
					return;
				}

				this.paymentsService.createIntent(this.linkId).subscribe({
					next: async ({ clientSecret }) => {
						await this.initStripe(clientSecret);
					},
					error: (err) => {
						if (err.status === 409) {
							this.state.set('paid');
						} else {
							this.state.set('error');
							this.errorMessage.set('No se pudo iniciar el proceso de pago.');
						}
					},
				});
			},
			error: () => {
				this.state.set('error');
				this.errorMessage.set('La liga de pago no existe o ha expirado.');
			},
		});
	}

	async pay(): Promise<void> {
		if (!this.stripe || !this.elements) {
			return;
		}

		this.state.set('processing');
		this.errorMessage.set('');

		const { error } = await this.stripe.confirmPayment({
			elements: this.elements,
			confirmParams: {
				return_url: window.location.href,
			},
			redirect: 'if_required',
		});

		if (error) {
			this.errorMessage.set(error.message ?? 'Error al procesar el pago.');
			this.state.set('form');
		} else {
			this.state.set('success');
		}
	}

	private async initStripe(clientSecret: string): Promise<void> {
		this.stripe = await loadStripe(environment.stripePublishableKey);

		if (!this.stripe) {
			this.state.set('error');
			this.errorMessage.set('No se pudo inicializar el procesador de pagos.');
			return;
		}

		this.elements = this.stripe.elements({
			clientSecret,
			appearance: {
				theme: 'flat',
				variables: {
					colorPrimary: '#191c1f',
					colorBackground: '#ffffff',
					colorText: '#191c1f',
					colorDanger: '#e23b4a',
					fontFamily: 'Urbanist, system-ui',
					borderRadius: '12px',
					spacingUnit: '4px',
				},
				rules: {
					'.Input': {
						border: '1.5px solid #c9c9cd',
						padding: '12px 14px',
					},
					'.Input:focus': {
						border: '1.5px solid #191c1f',
						boxShadow: 'none',
						outline: 'none',
					},
					'.Label': {
						fontSize: '14px',
						fontWeight: '500',
						color: '#505a63',
						marginBottom: '6px',
					},
				},
			},
		});

		this.state.set('form');

		// Wait for Angular to render the #payment-element div before mounting
		setTimeout(() => {
			const paymentElement = this.elements!.create('payment');
			paymentElement.mount('#payment-element');
		});
	}
}
