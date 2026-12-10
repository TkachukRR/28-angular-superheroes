import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-user-info-page',
	templateUrl: './user-info-page.component.html',
	styleUrls: ['./user-info-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class UserInfoPageComponent {}
