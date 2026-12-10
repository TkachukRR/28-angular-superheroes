import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, output, signal } from '@angular/core';

@Component({
	selector: 'app-timer',
	templateUrl: './timer.component.html',
	styleUrls: ['./timer.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class TimerComponent implements OnInit {
	public readonly seconds = signal(2);
	public readonly milliseconds = signal(0);
	public readonly timerFinished = output<void>();

	private timer?: ReturnType<typeof setInterval>;

	constructor() {
		inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
	}

	public ngOnInit(): void {
		this.startTimer();
	}

	public startTimer() {
		this.timer = setInterval(() => {
			let milliseconds = this.milliseconds() - 10;
			let seconds = this.seconds();
			if (milliseconds < 0) {
				seconds--;
				milliseconds = 990;
			}
			if (seconds < 0) {
				clearInterval(this.timer);
				seconds = 0;
				milliseconds = 0;
				this.timerFinished.emit();
			}
			this.seconds.set(seconds);
			this.milliseconds.set(milliseconds);
		}, 10);
	}
}
