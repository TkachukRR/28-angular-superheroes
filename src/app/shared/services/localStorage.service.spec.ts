import { TestBed } from '@angular/core/testing';
import { LocalStorageService } from './localStorage.service';
import { makeHero, makeUser } from '../../../testing/heroes';

describe('LocalStorageService', () => {
	let storage: LocalStorageService;

	beforeEach(() => {
		localStorage.clear();
		storage = TestBed.inject(LocalStorageService);
	});

	it('starts with no registered users and an empty session', () => {
		expect(storage.getRegisteredUsers()).toEqual([]);
		expect(storage.getUserSession()).toEqual({});
	});

	it('registers users and finds them by email and id', () => {
		storage.addNewUserToRegistered(makeUser());
		storage.addNewUserToRegistered(makeUser({ id: 2, email: 'two@example.com' }));

		expect(storage.getRegisteredEmails()).toEqual(['demo@example.com', 'two@example.com']);
		expect(storage.getFullUserInfoByEmail('two@example.com').id).toBe(2);
		expect(storage.getFullUserInfoById(1).email).toBe('demo@example.com');
	});

	it('updates favourites, selected hero and power-ups but keeps the password', () => {
		storage.addNewUserToRegistered(makeUser());
		storage.updateRegisteredUserByEmail(
			makeUser({ password: 'changed', favourites: [makeHero(1, 'Batman')], selectedHero: '1' })
		);

		const user = storage.getFullUserInfoByEmail('demo@example.com');
		expect(user.password).toBe('secret');
		expect(user.selectedHero).toBe('1');
		expect(user.favourites.length).toBe(1);
		expect(storage.getRegisteredUsers().length).toBe(1);
	});

	it('stores the session and expires it on logout', () => {
		storage.setUserSession({ userId: 1, expDate: new Date('2030-01-01') });
		expect(storage.getUserSession().userId).toBe(1);

		storage.clearUserSessionExpDate();
		expect(new Date(storage.getUserSession().expDate).getTime()).toBe(0);

		storage.removeUserSession();
		expect(storage.getUserSession()).toEqual({});
	});
});
