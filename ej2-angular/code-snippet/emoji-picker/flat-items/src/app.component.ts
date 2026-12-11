import { Component } from '@angular/core';
import { EmojiPickerModule, EmojiPickerItemModel } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker. -->
    <div id="container">
        <ejs-emojipicker [items]="items" [enableSearch]="false" [showRecent]="false"></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    // Items without a groupBy value are shown in one flat grid.
    public items: EmojiPickerItemModel[] = [
        { value: '👍', name: 'thumbs up', keywords: ['like', 'yes'] },
        { value: '❤️', name: 'red heart', keywords: ['love'] },
        { value: '😂', name: 'face with tears of joy', keywords: ['laugh'] },
        { value: '😮', name: 'face with open mouth', keywords: ['wow', 'surprise'] },
        { value: '😢', name: 'crying face', keywords: ['sad'] },
        { value: '🎉', name: 'party popper', keywords: ['celebrate', 'tada'] }
    ];
}
