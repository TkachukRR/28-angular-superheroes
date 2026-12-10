import { TestBed } from '@angular/core/testing';
import { ActiveUser } from '../interfaces';
import { AuthService } from './auth.service';
import { LocalStorageService } from './localStorage.service';
import { MessageService } from './message.service';

describe('AuthService', () => {
	let storage: LocalStorageService;
	let message: MessageService;
	let auth: AuthService;
	let session: ActiveUser;

	beforeEach(() => {
		auth = TestBed.inject(AuthService);
		storage = TestBed.inject(LocalStorageService);
		message = TestBed.inject(MessageService);
		vi.spyOn(storage, 'getUserSession').mockImplementation(() => session);
		vi.spyOn(storage, 'setUserSession').mockImplementation((activeUser: ActiveUser) => (session = activeUser));
		vi.spyOn(message, 'warning').mockReturnValue(undefined);
	});

	it('is not authenticated without a session', () => {
		session = {} as ActiveUser;

		expect(auth.checkAuthenticated()).toBe(false);
	});

	it('login creates a session that expires in one hour and counts as authenticated', () => {
		vi.spyOn(storage, 'getFullUserInfoByEmail').mockReturnValue({ id: 42 } as never);
		const before = Date.now();

		auth.login('hero@mail.com');

		expect(session.userId).toBe(42);
		const expiresIn = new Date(session.expDate).getTime() - before;
		expect(expiresIn).toBeGreaterThanOrEqual(3600 * 1000);
		expect(expiresIn).toBeLessThan(3600 * 1000 + 1000);
		expect(auth.checkAuthenticated()).toBe(true);
	});

	it('logout resets the expiry date so the user is signed out', () => {
		session = { userId: 1, expDate: new Date(Date.now() + 60000) };

		auth.logout();

		expect(new Date(session.expDate).getTime()).toBe(0);
		expect(auth.checkAuthenticated()).toBe(false);
	});

	it('warns and returns false when the session has expired', () => {
		session = { userId: 1, expDate: new Date(Date.now() - 1000) };

		expect(auth.checkAuthenticated()).toBe(false);
		expect(message.warning).toHaveBeenCalledWith('login again');
	});
});
