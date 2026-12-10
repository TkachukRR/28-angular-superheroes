import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Hero } from '../../shared/interfaces';

@Component({
	selector: 'app-fighter',
	templateUrl: './fighter.component.html',
	styleUrls: ['./fighter.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class FighterComponent {
	@Input() public fighter!: Hero;
}
