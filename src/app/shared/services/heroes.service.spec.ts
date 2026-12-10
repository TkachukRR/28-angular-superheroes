import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HeroesService } from './heroes.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('HeroesService recent searches', () => {
	let service: HeroesService;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [],
			providers: [HeroesService, provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
		});
		service = TestBed.inject(HeroesService);
	});

	it('appends new searches in order', () => {
		service.addRecentSearch('batman');
		service.addRecentSearch('superman');

		expect(service.getRecentSearches()).toEqual(['batman', 'superman']);
	});

	it('moves a repeated search to the end instead of duplicating it', () => {
		['batman', 'superman', 'flash'].forEach(search => service.addRecentSearch(search));
		service.addRecentSearch('batman');

		expect(service.getRecentSearches()).toEqual(['superman', 'flash', 'batman']);
	});

	it('keeps only the last 5 searches', () => {
		['a', 'b', 'c', 'd', 'e', 'f', 'g'].forEach(search => service.addRecentSearch(search));

		expect(service.getRecentSearches()).toEqual(['c', 'd', 'e', 'f', 'g']);
	});
});
