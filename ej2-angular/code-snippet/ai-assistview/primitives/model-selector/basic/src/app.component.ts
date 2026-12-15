import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { ModelSelectorPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-model-selector">
    <section class="demo-section">
      <h4>Model selector in a composer</h4>
      <div class="demo-composer">
        <textarea #prompt rows="3" placeholder="Ask anything" aria-label="Message"></textarea>
        <div class="demo-composer-footer">
          <div #selectorHost></div>
          <button type="button" class="e-btn" (click)="onSend()">Send</button>
        </div>
      </div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('selectorHost', { static: true }) public selectorHost!: ElementRef<HTMLElement>;
  @ViewChild('prompt', { static: true }) public prompt!: ElementRef<HTMLTextAreaElement>;
  private selector: any;

  public ngAfterViewInit(): void {
    this.selector = new ModelSelectorPrimitive({
      models: [
        { id: 'claude-opus', name: 'Claude Opus', provider: 'anthropic', info: 'Most capable for complex work',
          thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
        { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'anthropic', info: 'Balanced quality and speed',
          thinkingLevels: ['Low', 'High'] },
        { id: 'claude-haiku', name: 'Claude Haiku', provider: 'anthropic', info: 'Fastest for everyday tasks' }
      ],
      providers: [{ id: 'anthropic', name: 'Anthropic' }],
      value: 'claude-sonnet',
      thinking: 'High'
    } as any);
    this.selector.appendTo(this.selectorHost.nativeElement);
  }

  public onSend(): void {
    this.prompt.nativeElement.value = '';
  }

  public ngOnDestroy(): void {
    this.selector.destroy();
  }
}
