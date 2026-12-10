import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserSessionService } from './user-session.service';
import { MessageService } from './message.service';

/** Opens the battle page only when a hero has been chosen. */
export const checkFavouritesGuard: CanActivateFn = () => {
	if (inject(UserSessionService).getFavourites().length > 0) {
		return true;
	}
	inject(MessageService).warning('Choose hero for battle.');

	return inject(Router).createUrlTree(['/user', 'search']);
};
