import { Component, Input, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MessageService } from '../../services/message.service';

@Component({
	selector: 'app-message-window',
	standalone: false,
	templateUrl: './message-window.component.html',
	styleUrls: ['./message-window.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager
})
export class MessageWindowComponent implements OnInit, OnDestroy {
	@Input() public showTimeMs = 2000;

	public messageText = '';
	public type = 'warning';
	public windowSubscription!: Subscription;

	constructor(private messageService: MessageService) {}

	public ngOnInit() {
		this.windowSubscription = this.messageService.messageWindow$.subscribe(messageWindow => {
			this.messageText = messageWindow.messageText;
			this.type = messageWindow.type;

			const timeout = setTimeout(() => {
				clearTimeout(timeout);
				this.messageText = '';
			}, this.showTimeMs);
		});
	}

	public ngOnDestroy() {
		if (this.windowSubscription) {
			this.windowSubscription.unsubscribe();
		}
	}
}
