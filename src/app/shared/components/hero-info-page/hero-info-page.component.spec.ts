import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { HeroInfoPageComponent } from './hero-info-page.component';
import { makeHero } from '../../../../testing/heroes';

describe('HeroInfoPageComponent', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				{ provide: ActivatedRoute, useValue: { params: of({ heroName: 'Iron_Man' }) } }
			]
		});
	});

	it('loads the hero named in the URL and shows its details', async () => {
		const fixture = TestBed.createComponent(HeroInfoPageComponent);
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('.hero')).toBeNull();

		TestBed.inject(HttpTestingController)
			.expectOne(request => request.url.endsWith('/search/Iron_Man'))
			.flush({ response: 'success', 'results-for': 'Iron_Man', results: [makeHero(346, 'Iron Man', 85)] });
		await fixture.whenStable();

		const text = (fixture.nativeElement as HTMLElement).textContent?.replace(/\s+/g, ' ');
		expect(text).toContain('Iron Man');
		expect(text).toContain('Combat: 85');
		expect(text).toContain('Publisher: Marvel');
	});

	it('shows nothing when the hero is not found', async () => {
		const fixture = TestBed.createComponent(HeroInfoPageComponent);
		fixture.detectChanges();
		TestBed.inject(HttpTestingController)
			.expectOne(request => request.url.endsWith('/search/Iron_Man'))
			.flush({ response: 'error', error: 'not found' });
		await fixture.whenStable();

		expect(fixture.nativeElement.querySelector('.hero')).toBeNull();
	});
});
