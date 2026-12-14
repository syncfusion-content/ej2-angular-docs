import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CitationViewerPrimitive } from '@syncfusion/ej2-angular-interactive-chat';

@Component({
  standalone: true,
  selector: 'app-root',
  template: `<div class="primitive-citation-viewer">
    <section class="demo-section">
      <div #answer class="demo-answer"></div>
    </section>
  </div>`,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('answer', { static: true }) public answer!: ElementRef<HTMLElement>;
  private attachment: any;

  public ngAfterViewInit(): void {
    const sources: any[] = [
      {
        id: 'handbook', index: 1, title: 'Employee handbook', siteName: 'Contoso HR',
        url: 'https://docs.contoso.com/hr/handbook.pdf', page: 14, section: 'Returns',
        quote: 'Store credit is issued for opened items.', score: 0.92, publishedAt: '2026-03-01'
      },
      {
        id: 'faq', index: 2, title: 'Returns policy FAQ', siteName: 'Contoso Support',
        url: 'https://support.contoso.com/returns-faq', section: 'Section 3 · Refunds',
        quote: 'Opened items are refunded as store credit.', score: 0.81
      },
      {
        id: 'receipt', index: 3, title: 'Receipt guide', siteName: 'Contoso Finance',
        url: 'https://finance.contoso.com/receipts', page: 2, section: 'Proof of purchase',
        quote: 'Keep the receipt for 30 days.'
      }
    ];
    // The answer text contains [n] markers; attach turns them into citation chips linked to the sources.
    const element: HTMLElement = this.answer.nativeElement;
    element.innerHTML = 'Returns are accepted within 30 days of purchase. Opened items receive store credit [1][2]. ' +
      'Keep the receipt, note the restocking fee and ship the item back [3] within the window.';
    this.attachment = (CitationViewerPrimitive as any).attach(element, sources, { showMetadata: false });
  }

  public ngOnDestroy(): void {
    this.attachment.destroy();
    this.answer.nativeElement.textContent = '';
  }
}
