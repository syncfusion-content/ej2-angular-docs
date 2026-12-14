import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { ApprovalCardPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-approval-card">
    <section class="demo-section">
      <div #host></div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  private card: any;
  private timers: number[] = [];

  public ngAfterViewInit(): void {
    // The application owns the state: a simulated backend records the decision after a short delay.
    this.card = new ApprovalCardPrimitive({
      title: 'Send email',
      subtitle: 'Support agent',
      risk: 'Medium',
      approveText: 'Send',
      reason: 'The customer asked for a refund confirmation.',
      affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
      args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.' },
      preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
      editableFields: [
        { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
        { key: 'subject', label: 'Subject', required: true },
        { key: 'body', label: 'Body', type: 'MultilineText' }
      ],
      resolvedText: { Approved: 'Sent' },
      decision: (args: any) => {
        this.timers.push(window.setTimeout(() => {
          this.card.setProperties({
            state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
            resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
          });
        }, 900));
      }
    } as any, this.host.nativeElement as any);
  }

  public ngOnDestroy(): void {
    this.timers.forEach((id: number) => window.clearTimeout(id));
    this.card.destroy();
  }
}
