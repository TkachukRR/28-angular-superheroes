import { Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Hero } from '../../interfaces';
import { UserSessionService } from '../../services/user-session.service';
import { LocalStorageService } from '../../services/localStorage.service';
import { NgClass } from '@angular/common';

@Component({
	selector: 'app-hero-card',
	imports: [NgClass],
	templateUrl: './hero-card.component.html',
	styleUrls: ['./hero-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroCardComponent {
	private userSession = inject(UserSessionService);
	private storageService = inject(LocalStorageService);
	private router = inject(Router);

	public isFavourite = false;
	public isSelected = false;
	public readonly hero = input.required<Hero>();

	public addToFavourite(hero: Hero) {
		this.userSession.addToFavourites(hero);
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
	}

	public removeFromFavourites(id: string) {
		this.userSession.removeFromFavourites(id);
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
	}

	public setIsFavourite() {
		this.isFavourite = this.userSession.getFavourites().some((hero: Hero) => hero.id === this.hero().id);
	}

	public checkIsFavourite(): boolean {
		this.setIsFavourite();

		return this.isFavourite;
	}

	public addToSelected(id: string) {
		this.userSession.setSelectedHero(id);
		this.setIsFavourite();

		if (!this.isFavourite) {
			this.userSession.addToFavourites(this.hero());
		}
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
		this.setIsSelected();
	}

	public setIsSelected() {
		this.isSelected = this.userSession.getSelectedHero() === this.hero().id;
	}

	public checkIsSelected(): boolean {
		this.setIsSelected();

		return this.isSelected;
	}

	public showHeroInfo() {
		void this.router.navigate(['/hero-info', this.hero().name.trim().replace(' ', '_')]);
	}
}
