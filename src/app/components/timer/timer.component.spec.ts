import { TestBed } from '@angular/core/testing';
import { TimerComponent } from './timer.component';

describe('TimerComponent', () => {
	afterEach(() => vi.useRealTimers());

	it('counts down from 2 s and emits once at zero', () => {
		vi.useFakeTimers();
		const fixture = TestBed.createComponent(TimerComponent);
		const finished = vi.fn();
		fixture.componentInstance.timerFinished.subscribe(finished);
		fixture.detectChanges();

		vi.advanceTimersByTime(1000);
		fixture.detectChanges();
		expect(fixture.nativeElement.textContent.trim()).toBe('1:0');

		vi.advanceTimersByTime(3000);
		fixture.detectChanges();
		expect(fixture.nativeElement.textContent.trim()).toBe('0:0');
		expect(finished).toHaveBeenCalledTimes(1);
	});

	it('stops the interval when destroyed', () => {
		vi.useFakeTimers();
		const fixture = TestBed.createComponent(TimerComponent);
		fixture.detectChanges();
		const finished = vi.fn();
		fixture.componentInstance.timerFinished.subscribe(finished);
		fixture.destroy();

		vi.advanceTimersByTime(5000);
		expect(finished).not.toHaveBeenCalled();
		expect(fixture.componentInstance.seconds()).toBe(2);
	});
});
