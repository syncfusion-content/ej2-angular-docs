import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { AgentSelectorPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-agent-selector">
    <section class="demo-section">
      <div #host></div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  private selector: any;

  public ngAfterViewInit(): void {
    // The application owns the selection: the primitive raises change and the app stores the value.
    this.selector = new AgentSelectorPrimitive({
      agents: [
        { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
        { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus', capabilities: ['Web search', 'Files', 'Charts'] },
        { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy', availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
      ],
      value: 'general',
      change: (args: any) => {
        this.selector.value = args.agent;
      }
    } as any, this.host.nativeElement as any);
  }

  public ngOnDestroy(): void {
    this.selector.destroy();
  }
}
