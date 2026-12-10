import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';

@Component({
	selector: 'app-user-page',
	standalone: false,
	templateUrl: './user-page.component.html',
	styleUrls: ['./user-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class UserPageComponent {
	constructor(private auth: AuthService) {}

	public logout() {
		this.auth.logout();
	}
}
