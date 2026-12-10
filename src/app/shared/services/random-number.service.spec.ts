import { RandomNumberService } from './random-number.service';

describe('RandomNumberService', () => {
	const service = new RandomNumberService();

	afterEach(() => vi.restoreAllMocks());

	it('includes both bounds', () => {
		vi.spyOn(Math, 'random').mockReturnValue(0);
		expect(service.getRandomNumber(1, 731)).toBe(1);

		vi.spyOn(Math, 'random').mockReturnValue(0.9999);
		expect(service.getRandomNumber(1, 731)).toBe(731);
	});
});
