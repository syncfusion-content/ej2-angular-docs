import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { PromptInputPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-prompt-input">
    <div class="demo-chat">
      <div class="demo-thread" aria-live="polite">
        @for (text of messages; track $index) {
          <div class="demo-msg" data-role="user">{{ text }}</div>
        }
      </div>
      <div #host></div>
    </div>
    <p>Status: {{ status }}</p>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  public messages: string[] = [];
  public status: string = 'Ready';
  private prompt: any;

  public ngAfterViewInit(): void {
    this.prompt = new PromptInputPrimitive({
      placeholder: 'Ask about this quarter\'s numbers',
      allowAttachments: true,
      maxAttachments: 5,
      showCounter: true,
      maxLength: 400,
      toolbarItems: [
        { id: 'web', text: 'Search', iconCss: 'e-icons e-search', tooltip: 'Search the web', toggle: true }
      ],
      beforeSend: (args: any) => {
        this.messages = this.messages.concat(args.payload.text);
        this.status = 'Submitted';
        setTimeout(() => { this.status = 'Ready'; }, 1000);
      },
      beforeStop: () => { this.status = 'Ready'; }
    } as any);
    this.prompt.appendTo(this.host.nativeElement);
  }

  public ngOnDestroy(): void {
    this.prompt.destroy();
  }
}
