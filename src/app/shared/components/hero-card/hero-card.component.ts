import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Hero } from '../../interfaces';
import { UserSessionService } from '../../services/user-session.service';
import { LocalStorageService } from '../../services/localStorage.service';

@Component({
	selector: 'app-hero-card',
	standalone: false,
	templateUrl: './hero-card.component.html',
	styleUrls: ['./hero-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class HeroCardComponent {
	public isFavourite = false;
	public isSelected = false;
	@Input() public hero!: Hero;

	constructor(private userSession: UserSessionService, private storageService: LocalStorageService, private router: Router) {}

	public addToFavourite(hero: Hero) {
		this.userSession.addToFavourites(hero);
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
	}

	public removeFromFavourites(id: string) {
		this.userSession.removeFromFavourites(id);
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
	}

	public setIsFavourite() {
		this.isFavourite = this.userSession.getFavourites().some((hero: Hero) => hero.id === this.hero.id);
	}

	public checkIsFavourite(): boolean {
		this.setIsFavourite();

		return this.isFavourite;
	}

	public addToSelected(id: string) {
		this.userSession.setSelectedHero(id);
		this.setIsFavourite();

		if (!this.isFavourite) {
			this.userSession.addToFavourites(this.hero);
		}
		this.storageService.updateRegisteredUserByEmail(this.userSession.getActiveUser());
		this.setIsSelected();
	}

	public setIsSelected() {
		this.isSelected = this.userSession.getSelectedHero() === this.hero.id;
	}

	public checkIsSelected(): boolean {
		this.setIsSelected();

		return this.isSelected;
	}

	public showHeroInfo() {
		void this.router.navigate(['/hero-info', this.hero.name.trim().replace(' ', '_')]);
	}
}
