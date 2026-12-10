import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLinkActive, RouterLink, RouterOutlet } from '@angular/router';

@Component({
	selector: 'app-user-info-page',
	imports: [RouterLinkActive, RouterLink, RouterOutlet],
	templateUrl: './user-info-page.component.html',
	styleUrls: ['./user-info-page.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserInfoPageComponent {}
