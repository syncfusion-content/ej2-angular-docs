import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { AgentActivityPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-agent-activity">
    <section class="demo-section">
      <div #host></div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) public host!: ElementRef<HTMLElement>;
  private activity: any;
  private timer: number = 0;
  private index: number = 0;
  private readonly stepLabels: string[] = ['Search', 'Check order history', 'Draft the reply'];

  // The application owns the status and the steps; the primitive raises the control events.
  private stepsFor(active: number): any[] {
    return this.stepLabels.map((label: string, i: number) => ({
      label: label,
      status: i < active ? 'Completed' : i === active ? 'Active' : 'Pending'
    }));
  }

  private advance(): void {
    this.activity.setProperties({ steps: this.stepsFor(this.index) });
    this.timer = window.setTimeout(() => {
      this.index++;
      if (this.index < this.stepLabels.length) {
        this.advance();
      } else {
        this.activity.setProperties({ status: 'Completed', steps: this.stepsFor(this.index) });
      }
    }, 1500);
  }

  private start(): void {
    window.clearTimeout(this.timer);
    this.index = 0;
    this.activity.setProperties({ status: 'Queued', steps: this.stepsFor(0), startedAt: null });
    this.timer = window.setTimeout(() => {
      this.activity.setProperties({ status: 'Running', startedAt: Date.now() });
      this.advance();
    }, 1500);
  }

  public ngAfterViewInit(): void {
    this.activity = new AgentActivityPrimitive({
      agentName: 'Support agent',
      runId: 'run-1',
      queuePosition: 2,
      queueLength: 3,
      allowPause: true,
      allowStop: true,
      allowRetry: true,
      showSteps: true,
      steps: this.stepsFor(0),
      pause: () => {
        window.clearTimeout(this.timer);
        this.activity.setProperties({ status: 'Paused' });
      },
      resume: () => {
        this.activity.setProperties({ status: 'Running' });
        this.advance();
      },
      stop: () => {
        window.clearTimeout(this.timer);
        this.activity.setProperties({ status: 'Cancelled' });
      },
      retry: () => this.start()
    } as any, this.host.nativeElement as any);
    this.start();
  }

  public ngOnDestroy(): void {
    window.clearTimeout(this.timer);
    this.activity.destroy();
  }
}
