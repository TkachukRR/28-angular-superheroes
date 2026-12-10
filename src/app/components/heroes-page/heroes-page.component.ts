import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { HeroesService } from '../../shared/services/heroes.service';
import { HeroCardComponent } from '../../shared/components/hero-card/hero-card.component';

@Component({
	selector: 'app-heroes-page',
	imports: [HeroCardComponent],
	templateUrl: './heroes-page.component.html',
	styleUrls: ['./heroes-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroesPageComponent {
	public readonly heroes = inject(HeroesService).heroes;
}
