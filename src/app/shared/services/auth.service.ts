import { Injectable, inject } from '@angular/core';
import { ActiveUser } from '../interfaces';
import { LocalStorageService } from './localStorage.service';
import { MessageService } from './message.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
	private localStorageService = inject(LocalStorageService);
	private message = inject(MessageService);

	public login(userEmail: string): void {
		const userId = this.localStorageService.getFullUserInfoByEmail(userEmail).id;
		const activeUser: ActiveUser = {
			userId,
			expDate: new Date(new Date().getTime() + 3600 * 1000)
		};

		this.localStorageService.setUserSession(activeUser);
	}

	public logout(): void {
		this.localStorageService.clearUserSessionExpDate();
	}

	public checkAuthenticated(): boolean {
		if (
			!this.localStorageService.getUserSession().expDate ||
			new Date(this.localStorageService.getUserSession().expDate).getTime() === new Date(0).getTime()
		) {
			return false;
		}

		if (new Date(this.localStorageService.getUserSession().expDate) < new Date()) {
			this.message.warning('login again');

			return false;
		}

		return true;
	}
}
