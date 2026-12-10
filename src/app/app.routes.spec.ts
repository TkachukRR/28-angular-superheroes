import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { AppComponent } from './app.component';
import { AuthService } from './shared/services/auth.service';
import { makeUser, signIn } from '../testing/heroes';

describe('app routes', () => {
	beforeEach(() => {
		localStorage.clear();
		TestBed.configureTestingModule({ providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()] });
	});

	it('sends a guest to the login page', async () => {
		const harness = await RouterTestingHarness.create();
		await harness.navigateByUrl('/user/info/heroes');
		expect(TestBed.inject(Router).url).toBe('/login');
		expect(harness.routeNativeElement?.querySelector('.login__header')?.textContent).toBe('Login page');
	});

	it('opens the user pages for a signed-in user and logs out', async () => {
		signIn(makeUser());
		const harness = await RouterTestingHarness.create();

		for (const page of ['heroes', 'battles', 'powerups']) {
			await harness.navigateByUrl(`/user/info/${page}`);
			expect(harness.routeNativeElement?.querySelector('.information__list')).not.toBeNull();
		}

		await harness.navigateByUrl('/user/search');
		TestBed.inject(HttpTestingController).expectOne(request => request.url.endsWith('/search/super'));
		(harness.routeNativeElement as HTMLElement).querySelector<HTMLButtonElement>('.user__logout')!.click();
		expect(TestBed.inject(AuthService).checkAuthenticated()).toBe(false);
	});
});

describe('AppComponent', () => {
	it('renders the header with the battle link and the toast area', async () => {
		TestBed.configureTestingModule({ providers: [provideRouter([])] });
		const fixture = TestBed.createComponent(AppComponent);
		await fixture.whenStable();
		const element = fixture.nativeElement as HTMLElement;

		expect(element.querySelector('.title__link')?.textContent).toBe('Super Heroes');
		expect(element.querySelector('.button__battle')?.getAttribute('href')).toBe('/battle');
		expect(element.querySelector('app-main-layout router-outlet')).not.toBeNull();
		expect(element.querySelector('app-message-window')).not.toBeNull();
	});
});
