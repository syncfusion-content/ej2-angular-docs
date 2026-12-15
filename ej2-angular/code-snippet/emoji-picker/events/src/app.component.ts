import { Component } from '@angular/core';
import { EmojiPickerModule, EmojiPickerBeforeOpenCloseEventArgs, EmojiPickerOpenCloseEventArgs, EmojiSearchEventArgs, EmojiSelectEventArgs } from '@syncfusion/ej2-angular-emoji-picker';

@Component({
    imports: [
        EmojiPickerModule
    ],
    standalone: true,
    selector: 'app-root',
    template: `<!-- To render the Emoji Picker. -->
    <div id="container">
        <ejs-emojipicker (created)="onCreated()" (beforeOpen)="onBeforeOpen($event)" (open)="onOpen($event)" (beforeClose)="onBeforeClose($event)" (close)="onClose($event)" (select)="onSelect($event)" (search)="onSearch($event)" (destroyed)="onDestroyed()"></ejs-emojipicker>
    </div>`
})

export class AppComponent {
    public onCreated(): void {
        console.log('created');
    }
    public onBeforeOpen(args: EmojiPickerBeforeOpenCloseEventArgs): void {
        console.log('beforeOpen', args);
    }
    public onOpen(args: EmojiPickerOpenCloseEventArgs): void {
        console.log('open', args);
    }
    public onBeforeClose(args: EmojiPickerBeforeOpenCloseEventArgs): void {
        console.log('beforeClose', args);
    }
    public onClose(args: EmojiPickerOpenCloseEventArgs): void {
        console.log('close', args);
    }
    public onSelect(args: EmojiSelectEventArgs): void {
        console.log('select', args);
    }
    public onSearch(args: EmojiSearchEventArgs): void {
        console.log('search', args);
    }
    public onDestroyed(): void {
        console.log('destroyed');
    }
}
