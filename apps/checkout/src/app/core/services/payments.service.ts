import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentsService {
	private http = inject(HttpClient);

	createIntent(linkId: string): Observable<{ clientSecret: string }> {
		return this.http.post<{ clientSecret: string }>(`${environment.apiUrl}/payments/intent`, {
			linkId,
		});
	}
}
