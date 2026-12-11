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
        <ejs-emojipicker [itemTemplate]="itemTemplate"></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    // Renders each item with a custom element.
    public itemTemplate: string = '<span class="e-custom-emoji" title="${name}">${value}</span>';
}
