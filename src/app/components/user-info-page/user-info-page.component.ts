import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-user-info-page',
	standalone: false,
	templateUrl: './user-info-page.component.html',
	styleUrls: ['./user-info-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class UserInfoPageComponent {}
