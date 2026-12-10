import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LoginPageComponent } from './login-page.component';
import { LocalStorageService } from '../../shared/services/localStorage.service';
import { AuthService } from '../../shared/services/auth.service';
import { UserSessionService } from '../../shared/services/user-session.service';
import { MessageService } from '../../shared/services/message.service';

describe('LoginPageComponent', () => {
	let navigate: ReturnType<typeof vi.fn>;

	beforeEach(() => {
		localStorage.clear();
		vi.useFakeTimers();
		TestBed.configureTestingModule({ providers: [provideRouter([])] });
		navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true) as never;
	});

	afterEach(() => vi.useRealTimers());

	it('registers the demo user once and signs in after 1 s', () => {
		const fixture = TestBed.createComponent(LoginPageComponent);
		fixture.detectChanges();
		expect(TestBed.inject(LocalStorageService).getRegisteredEmails()).toEqual(['111']);

		vi.advanceTimersByTime(1000);
		expect(TestBed.inject(AuthService).checkAuthenticated()).toBe(true);
		expect(TestBed.inject(UserSessionService).getActiveUser().email).toBe('111');
		expect(navigate).toHaveBeenCalledWith(['/user', 'search']);

		fixture.destroy();
		TestBed.createComponent(LoginPageComponent).detectChanges();
		expect(TestBed.inject(LocalStorageService).getRegisteredEmails()).toEqual(['111']);
	});

	it('refuses a wrong password', () => {
		const warning = vi.spyOn(TestBed.inject(MessageService), 'warning');
		const fixture = TestBed.createComponent(LoginPageComponent);
		fixture.detectChanges();
		fixture.componentInstance.loginForm.patchValue({ password: 'wrong' });

		fixture.componentInstance.singIn();
		expect(warning).toHaveBeenCalledWith('Wrong password');
		expect(navigate).not.toHaveBeenCalled();
	});
});
