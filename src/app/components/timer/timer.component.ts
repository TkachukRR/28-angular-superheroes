import { Component, EventEmitter, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-timer',
	standalone: false,
	templateUrl: './timer.component.html',
	styleUrls: ['./timer.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class TimerComponent implements OnInit {
	public seconds!: number;
	public milliseconds = 0;
	@Output() public readonly timerFinished: EventEmitter<void> = new EventEmitter();

	private timer?: ReturnType<typeof setInterval>;

	public ngOnInit(): void {
		this.seconds = 2;
		this.startTimer();
	}

	public startTimer() {
		this.timer = setInterval(() => {
			this.milliseconds -= 10;
			if (this.milliseconds < 0) {
				this.seconds--;
				this.milliseconds = 990;
			}
			if (this.seconds < 0) {
				clearInterval(this.timer);
				this.seconds = 0;
				this.milliseconds = 0;
				this.timerFinished.emit();
			}
		}, 10);
	}
}
