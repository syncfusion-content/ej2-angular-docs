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
        <ejs-emojipicker [items]="items"></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    // Items with the same groupBy value are shown in one category.
    public items: EmojiPickerItemModel[] = [
        { value: '😀', name: 'grinning face', keywords: ['smile', 'happy'], groupBy: 'Smileys & People' },
        { value: '😂', name: 'face with tears of joy', keywords: ['laugh', 'lol'], groupBy: 'Smileys & People' },
        { value: '😍', name: 'smiling face with heart-eyes', keywords: ['love'], groupBy: 'Smileys & People' },
        { value: '🤔', name: 'thinking face', keywords: ['hmm', 'think'], groupBy: 'Smileys & People' },
        { value: '🐶', name: 'dog face', keywords: ['pet', 'puppy'], groupBy: 'Animals & Nature' },
        { value: '🐱', name: 'cat face', keywords: ['pet', 'kitten'], groupBy: 'Animals & Nature' },
        { value: '🌵', name: 'cactus', keywords: ['plant', 'desert'], groupBy: 'Animals & Nature' },
        { value: '🍕', name: 'pizza', keywords: ['food', 'slice'], groupBy: 'Food & Drink' },
        { value: '☕', name: 'hot beverage', keywords: ['coffee', 'tea'], groupBy: 'Food & Drink' },
        { value: '🎂', name: 'birthday cake', keywords: ['birthday', 'party'], groupBy: 'Food & Drink' }
    ];
}
