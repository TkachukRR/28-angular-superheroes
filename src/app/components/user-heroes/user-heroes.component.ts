import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Hero } from '../../shared/interfaces';
import { UserSessionService } from '../../shared/services/user-session.service';

@Component({
	selector: 'app-user-heroes',
	standalone: false,
	templateUrl: './user-heroes.component.html',
	styleUrls: ['./user-heroes.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class UserHeroesComponent implements OnInit {
	public favouriteHeroes!: Array<Hero>;

	constructor(private userSession: UserSessionService) {}

	public ngOnInit() {
		this.setFavouriteHeroes();
	}

	private setFavouriteHeroes() {
		this.favouriteHeroes = this.userSession.getFavourites();
	}
}
