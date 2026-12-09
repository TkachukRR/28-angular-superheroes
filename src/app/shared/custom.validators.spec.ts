import { FormControl, ValidatorFn } from '@angular/forms';
import { CustomValidators } from './custom.validators';

describe('CustomValidators', () => {
	const validate = (validator: ValidatorFn | null, value: string) => (validator as ValidatorFn)(new FormControl(value));

	describe('supportsDomains', () => {
		const validator = CustomValidators.supportsDomains(['.com', '.net']);

		it('accepts an email that ends with a supported domain', () => {
			expect(validate(validator, 'bruce@wayne.com')).toBeNull();
			expect(validate(validator, 'clark@daily.net')).toBeNull();
		});

		it('rejects other domains and lists the supported ones', () => {
			expect(validate(validator, 'tony@stark.io')).toEqual({ restrictedDomain: true, supportsDomains: '.com, .net' });
		});
	});

	describe('maxLengthAfterAt', () => {
		const validator = CustomValidators.maxLengthAfterAt(5);

		it('accepts a domain part up to the limit', () => {
			expect(validate(validator, 'peter@a.com')).toBeNull();
		});

		it('reports the current length when the part after the last "@" is too long', () => {
			expect(validate(validator, 'peter@parker.com')).toEqual({ lengthAfterAt: true, maxLength: 5, currentLength: 10 });
		});
	});

	describe('allowedDotsBeforeAt', () => {
		const validator = CustomValidators.allowedDotsBeforeAt(3);

		it('accepts fewer dots than the limit before the "@"', () => {
			expect(validate(validator, 'a.b.c@mail.com')).toBeNull();
		});

		it('rejects the email once the number of dots before the "@" reaches the limit', () => {
			expect(validate(validator, 'a.b.c.d@mail.com')).toEqual({ dotsBeforeAt: true, allowedDotsBeforeAt: 3 });
		});
	});
});
