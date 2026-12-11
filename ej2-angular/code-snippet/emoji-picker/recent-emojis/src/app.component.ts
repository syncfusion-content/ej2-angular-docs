import { Component } from '@angular/core';
import { EmojiPickerModule } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker. -->
    <div id="container">
        <ejs-emojipicker id="emoji-picker-recent" [showRecent]="true" [enablePersistence]="true"></ejs-emojipicker>
    </div>`
})

export class AppComponent { }
