import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { PaymentLink } from '../types/payment-link';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentLinksService {
	private http = inject(HttpClient);

	getLink(id: string): Observable<PaymentLink> {
		return this.http.get<PaymentLink>(`${environment.apiUrl}/links/${id}`);
	}
}
