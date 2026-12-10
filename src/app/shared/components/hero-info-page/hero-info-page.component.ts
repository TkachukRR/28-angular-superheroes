import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { HeroesService } from '../../services/heroes.service';
import { Hero } from '../../interfaces';

@Component({
	selector: 'app-hero-info-page',
	templateUrl: './hero-info-page.component.html',
	styleUrls: ['./hero-info-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroInfoPageComponent {
	private readonly heroesService = inject(HeroesService);

	/** The first hero found by the name in the URL; undefined while loading. */
	public readonly hero = toSignal(
		inject(ActivatedRoute).params.pipe(
			switchMap(params => this.heroesService.getByName(params['heroName'])),
			map(response => (response.response === 'success' ? (response.results[0] as Hero | undefined) : undefined))
		)
	);
}
