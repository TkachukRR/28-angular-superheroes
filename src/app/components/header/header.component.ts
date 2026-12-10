import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-header',
	standalone: false,
	templateUrl: './header.component.html',
	styleUrls: ['./header.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class HeaderComponent {}
