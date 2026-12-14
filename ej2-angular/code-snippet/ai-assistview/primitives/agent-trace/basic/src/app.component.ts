import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { AgentTracePrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-agent-trace">
    <section class="demo-section">
      <div #host></div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  private trace: any;

  public ngAfterViewInit(): void {
    // Times are milliseconds from the start of the run.
    this.trace = new AgentTracePrimitive({
      traceId: 'support-1',
      title: 'Support agent run',
      spans: [
        { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
        { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
          inputTokens: 812, outputTokens: 164, cost: 0.0042, output: { content: 'I will look the order up.' } },
        { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
          input: { orderId: 1042 }, output: { status: 'delayed', carrier: 'DHL' } },
        { id: 'approve', parentId: 'run', name: 'Approve refund', kind: 'Approval', startTime: 3200, endTime: 6200, approval: 'Approved',
          approvedBy: 'Dana Ortiz' },
        { id: 'handoff', parentId: 'run', name: 'Hand off to billing', kind: 'Handoff', agentName: 'Support', targetAgentName: 'Billing',
          startTime: 6250, endTime: 6350 }
      ]
    } as any, this.host.nativeElement as any);
  }

  public ngOnDestroy(): void {
    this.trace.destroy();
  }
}
