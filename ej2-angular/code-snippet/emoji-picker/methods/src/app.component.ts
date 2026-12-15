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
        <div class="method-buttons">
            <button class="e-btn" (click)="emojiPicker?.show()">Show</button>
            <button class="e-btn" (click)="emojiPicker?.hide()">Hide</button>
            <button class="e-btn" (click)="emojiPicker?.toggle()">Toggle</button>
        </div>
        <ejs-emojipicker #emojiPicker></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    @ViewChild('emojiPicker')
    public emojiPicker?: EmojiPickerComponent;
}
