import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { ConversationManagerPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-conversation-manager">
    <div class="demo-shell">
      <div #history></div>
      <div class="e-main-content">
        <div class="demo-bar">
          <button type="button" class="e-btn" (click)="onOpen()">Chats</button>
          <strong>{{ title }}</strong>
        </div>
        <div class="demo-chat" aria-live="polite">
          @for (text of messages; track $index) {
            <p>{{ text }}</p>
          }
        </div>
      </div>
    </div>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('history', { static: true }) public history!: ElementRef<HTMLElement>;
  public title: string = 'Plan the product launch';
  public messages: string[] = ['Draft the launch checklist.', 'Review the pricing page.'];
  private manager: any;

  public onOpen(): void {
    this.manager.toggle(true);
  }

  public ngAfterViewInit(): void {
    const HOUR: number = 3600000;
    let store: any[] = [
      { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
      { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
      { id: 'c3', title: 'Weekly report draft', updatedAt: Date.now() - 3 * 24 * HOUR },
      { id: 'c4', title: 'Old budget notes', updatedAt: Date.now() - 40 * 24 * HOUR, archived: true }
    ];
    let nextId: number = 5;

    this.manager = new ConversationManagerPrimitive({
      conversations: store.slice(),
      activeId: 'c1',
      headerTitle: 'Contoso Copilot',
      select: (args: any) => {
        const item: any = store.filter((entry: any) => entry.id === args.id)[0];
        this.title = item ? item.title : 'No conversation open';
        this.messages = ['Select a conversation to see its messages.'];
      },
      create: () => {
        const id: string = 'c' + nextId++;
        store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(store);
        this.manager.conversations = store.slice();
        this.manager.activeId = id;
        this.title = 'New chat';
        this.messages = [];
      },
      rename: (args: any) => {
        store = store.map((entry: any) => entry.id === args.id ? Object.assign({}, entry, { title: args.title }) : entry);
        this.manager.conversations = store.slice();
      },
      pin: (args: any) => {
        store = store.map((entry: any) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { pinned: !!args.pinned }) : entry);
        this.manager.conversations = store.slice();
      },
      archive: (args: any) => {
        store = store.map((entry: any) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: true }) : entry);
        this.manager.conversations = store.slice();
      },
      restore: (args: any) => {
        store = store.map((entry: any) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: false }) : entry);
        this.manager.conversations = store.slice();
      },
      delete: (args: any) => {
        store = store.filter((entry: any) => args.ids.indexOf(entry.id) === -1);
        this.manager.conversations = store.slice();
      }
    } as any);
    this.manager.appendTo(this.history.nativeElement);
  }

  public ngOnDestroy(): void {
    this.manager.destroy();
  }
}
