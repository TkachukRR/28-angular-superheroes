import { Hero, RegisteredUser } from '../app/shared/interfaces';

/** A hero as the SuperHero API returns it; every power stat is `stat`. */
export function makeHero(id: number | string, name: string, stat = 50): Hero {
	const value = String(stat);

	return {
		response: 'success',
		id: String(id),
		name,
		powerstats: { combat: value, durability: value, intelligence: value, power: value, speed: value, strength: value },
		image: { url: `https://example.org/${id}.jpg` },
		biography: { 'full-name': name, publisher: 'Marvel' } as never,
		appearance: { gender: 'Male', race: 'Human' } as never
	};
}

export function makeUser(overrides: Partial<RegisteredUser> = {}): RegisteredUser {
	return {
		id: 1,
		email: 'demo@example.com',
		password: 'secret',
		name: 'demo',
		favourites: [],
		selectedHero: '',
		powerUps: [],
		...overrides
	};
}

/** Stores the user as registered and signed in, the way the login page does. */
export function signIn(user: RegisteredUser, expiresInMs = 3600_000): void {
	localStorage.setItem('registeredUsers', JSON.stringify([user]));
	localStorage.setItem('session', JSON.stringify({ userId: user.id, expDate: new Date(Date.now() + expiresInMs) }));
}
