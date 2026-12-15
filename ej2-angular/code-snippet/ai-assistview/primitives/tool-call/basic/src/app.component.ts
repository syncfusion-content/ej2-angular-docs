import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { ToolCallPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-tool-call">
    <div #host></div>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  private call: any;
  private timers: number[] = [];

  private later(ms: number, action: () => void): void {
    this.timers.push(window.setTimeout(action, ms));
  }

  public ngAfterViewInit(): void {
    const input: any = { database: 'analytics', query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3' };
    const rows: any[] = [
      { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
      { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
      { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
    ];

    this.call = new ToolCallPrimitive({
      toolName: 'database_query',
      serverName: 'mcp-postgres',
      status: 'Pending',
      allowCancel: true,
      approvalResponse: (args: any) => {
        if (!args.approved) {
          this.call.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
          return;
        }
        this.call.setProperties({ approval: { approved: true }, status: 'Responded' });
        this.later(500, () => this.call.setProperties({ status: 'Running', startedAt: Date.now(), progressText: 'Querying users' }));
        this.later(2300, () => this.call.setProperties({
          status: 'Completed', output: rows, resultSummary: '3 rows', durationMs: 1800, progressText: ''
        }));
      },
      cancel: () => this.call.setProperties({ status: 'Cancelled' })
    } as any, this.host.nativeElement as any);

    // The input streams in, then the backend asks for approval.
    this.later(600, () => this.call.setProperties({ input: input }));
    this.later(1400, () => this.call.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: 'This tool will execute a query on the production database.' } }));
  }

  public ngOnDestroy(): void {
    this.timers.forEach((id: number) => window.clearTimeout(id));
    this.call.destroy();
  }
}
