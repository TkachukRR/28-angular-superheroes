import { Injectable, inject, signal } from '@angular/core';
import { AvailablePowerup, Hero, RegisteredUser } from '../interfaces';
import { LocalStorageService } from './localStorage.service';

/**
 * The signed-in user's favourites, selected hero and power-ups.
 * The state lives in a signal and is replaced immutably, so every OnPush view
 * that reads it (e.g. all hero cards on the page) re-renders when it changes.
 */
@Injectable({
	providedIn: 'root'
})
export class UserSessionService {
	private localStorageService = inject(LocalStorageService);

	private readonly activeUser = signal<RegisteredUser>(
		this.localStorageService.getFullUserInfoById(this.localStorageService.getUserSession().userId)
	);

	public setActiveUser(user: RegisteredUser): void {
		this.activeUser.set({ ...user });
	}

	public getActiveUser(): RegisteredUser {
		return this.activeUser();
	}

	public setSelectedHero(heroId: string) {
		this.activeUser.update(user => ({ ...user, selectedHero: heroId }));
	}

	public getSelectedHero(): string {
		return this.activeUser()?.selectedHero;
	}

	public addToFavourites(hero: Hero): void {
		const newHero: Hero = { ...hero, fights: [] };
		this.activeUser.update(user => ({ ...user, favourites: [...user.favourites, newHero] }));
	}

	public removeFromFavourites(id: string): void {
		this.activeUser.update(user => ({ ...user, favourites: user.favourites.filter((hero: Hero) => hero.id !== id) }));
	}

	public getFavourites(): Hero[] {
		return this.activeUser()?.favourites ?? [];
	}

	public getPowerups(): AvailablePowerup[] {
		return this.activeUser()?.powerUps ?? [];
	}

	/** Spends one power-up and drops it from the list when none are left. */
	public usePowerup(powerName: string): void {
		this.activeUser.update(user => ({
			...user,
			powerUps: user.powerUps
				.map(powerup => (powerup.powerName === powerName ? { ...powerup, quantity: powerup.quantity - 1 } : powerup))
				.filter(powerup => powerup.quantity > 0)
		}));
	}

	public addPowerup(newPowerup: AvailablePowerup): void {
		this.activeUser.update(user => {
			const same = user.powerUps.find(power => power.powerName === newPowerup.powerName && power.title === newPowerup.title);
			const powerUps = same
				? user.powerUps.map(power => (power === same ? { ...power, quantity: power.quantity + 1 } : power))
				: [
						...user.powerUps,
						{
							addPowerfull: newPowerup.addPowerfull,
							powerName: newPowerup.powerName,
							quantity: newPowerup.quantity,
							title: newPowerup.title
						}
				  ];

			return { ...user, powerUps };
		});
	}

	public addToFights(heroId: string, opponentName: string, win: 'false' | 'true') {
		this.activeUser.update(user => ({
			...user,
			favourites: user.favourites.map(hero =>
				hero.id === heroId ? { ...hero, fights: [...(hero.fights ?? []), { date: Date(), opponentName, win }] } : hero
			)
		}));
	}
}
