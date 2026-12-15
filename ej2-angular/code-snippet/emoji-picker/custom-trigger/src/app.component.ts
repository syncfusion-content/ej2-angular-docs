import { Component, ViewChild } from '@angular/core';
import { EmojiPickerModule, EmojiPickerComponent } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker. -->
    <div id="container">
        <button id="emoji-trigger" class="e-btn" (click)="onTriggerClick()">Add reaction</button>
        <ejs-emojipicker #emojiPicker [showButton]="false" relateTo="#emoji-trigger"></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    @ViewChild('emojiPicker')
    public emojiPicker?: EmojiPickerComponent;

    // Opens or closes the popup from the custom trigger.
    public onTriggerClick(): void {
        this.emojiPicker?.toggle();
    }
}
