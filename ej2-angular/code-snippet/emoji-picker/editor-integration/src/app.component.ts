import { Component } from '@angular/core';
import { EmojiPickerModule, EmojiSelectEventArgs } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker. -->
    <div id="container">
        <div class="editor-row">
            <textarea #message id="message" placeholder="Type a message" (blur)="onBlur(message)"></textarea>
            <ejs-emojipicker (select)="onSelect($event, message)" (close)="message.focus()" [focusOnClose]="false"></ejs-emojipicker>
        </div>
    </div>`
})

export class AppComponent {
    private start: number = 0;
    private end: number = 0;

    // Stores the caret position before the focus moves to the popup.
    public onBlur(textarea: HTMLTextAreaElement): void {
        this.start = textarea.selectionStart;
        this.end = textarea.selectionEnd;
    }

    // Inserts the selected emoji at the stored caret position.
    public onSelect(args: EmojiSelectEventArgs, textarea: HTMLTextAreaElement): void {
        textarea.setRangeText(args.item.value as string, this.start, this.end, 'end');
        this.start = this.end = textarea.selectionStart;
    }
}
