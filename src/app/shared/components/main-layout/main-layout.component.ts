import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-main-layout',
	standalone: false,
	templateUrl: './main-layout.component.html',
	styleUrls: ['./main-layout.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class MainLayoutComponent {}
