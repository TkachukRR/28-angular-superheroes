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
		storage = new LocalStorageService();
		message = new MessageService();
		auth = new AuthService(storage, message);
		spyOn(storage, 'getUserSession').and.callFake(() => session);
		spyOn(storage, 'setUserSession').and.callFake((activeUser: ActiveUser) => (session = activeUser));
		spyOn(message, 'warning');
	});

	it('is not authenticated without a session', () => {
		session = {} as ActiveUser;

		expect(auth.checkAuthenticated()).toBeFalse();
	});

	it('login creates a session that expires in one hour and counts as authenticated', () => {
		spyOn(storage, 'getFullUserInfoByEmail').and.returnValue({ id: 42 } as never);
		const before = Date.now();

		auth.login('hero@mail.com');

		expect(session.userId).toBe(42);
		const expiresIn = new Date(session.expDate).getTime() - before;
		expect(expiresIn).toBeGreaterThanOrEqual(3600 * 1000);
		expect(expiresIn).toBeLessThan(3600 * 1000 + 1000);
		expect(auth.checkAuthenticated()).toBeTrue();
	});

	it('logout resets the expiry date so the user is signed out', () => {
		session = { userId: 1, expDate: new Date(Date.now() + 60_000) };

		auth.logout();

		expect(new Date(session.expDate).getTime()).toBe(0);
		expect(auth.checkAuthenticated()).toBeFalse();
	});

	it('warns and returns false when the session has expired', () => {
		session = { userId: 1, expDate: new Date(Date.now() - 1000) };

		expect(auth.checkAuthenticated()).toBeFalse();
		expect(message.warning).toHaveBeenCalledWith('login again');
	});
});
