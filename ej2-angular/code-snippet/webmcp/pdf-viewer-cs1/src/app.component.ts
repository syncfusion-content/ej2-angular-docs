import { Component } from '@angular/core';
import { PdfViewerModule, ToolbarService, MagnificationService, NavigationService, TextSearchService, TextSelectionService, AnnotationService, FormFieldsService, FormDesignerService, BookmarkViewService, ThumbnailViewService, PrintService } from '@syncfusion/ej2-angular-pdfviewer';
import { WebMcp, PdfViewerWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(PdfViewerWebMcp);

@Component({
    imports: [PdfViewerModule, EjsWebMcpDirective],
    providers: [ToolbarService, MagnificationService, NavigationService, TextSearchService, TextSelectionService, AnnotationService,
        FormFieldsService, FormDesignerService, BookmarkViewService, ThumbnailViewService, PrintService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-pdfviewer #pdfviewer [ejsWebMcp]="pdfviewer" [webMcpOptions]="webMcpOptions" [documentPath]="documentPath" [resourceUrl]="resourceUrl" height="500px"></ejs-pdfviewer>`
})
export class AppComponent {
    public documentPath: string = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
    public resourceUrl: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';

    public webMcpOptions: RegisterOptions = {
        name: 'pdf-viewer',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['pdfviewer.annotations.read', 'pdfviewer.document.read', 'pdfviewer.forms.read', 'pdfviewer.text.read', 'pdfviewer.view.update'],
            Editor: ['pdfviewer.annotations.delete', 'pdfviewer.annotations.read', 'pdfviewer.annotations.write', 'pdfviewer.document.export', 'pdfviewer.document.read', 'pdfviewer.forms.delete', 'pdfviewer.forms.read', 'pdfviewer.forms.write', 'pdfviewer.history.update', 'pdfviewer.pages.extract', 'pdfviewer.redaction.apply', 'pdfviewer.redaction.write', 'pdfviewer.text.read', 'pdfviewer.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
