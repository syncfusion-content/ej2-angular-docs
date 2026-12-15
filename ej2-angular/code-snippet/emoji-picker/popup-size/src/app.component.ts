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
        <ejs-emojipicker [popupWidth]="300" popupHeight="320px"></ejs-emojipicker>
    </div>`
})

export class AppComponent { }
