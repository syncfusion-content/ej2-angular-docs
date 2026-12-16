import { Component } from '@angular/core';
import { DocumentEditorModule, EditorService, SelectionService, SearchService, EditorHistoryService, SfdtExportService } from '@syncfusion/ej2-angular-documenteditor';
import { WebMcp, DocumentEditorWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(DocumentEditorWebMcp);

@Component({
    imports: [DocumentEditorModule, EjsWebMcpDirective],
    providers: [EditorService, SelectionService, SearchService, EditorHistoryService, SfdtExportService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-documenteditor #editor [ejsWebMcp]="editor" [webMcpOptions]="webMcpOptions" height="400px" [isReadOnly]="false" [enableEditor]="true" [enableSelection]="true"
        [enableSearch]="true" [enableEditorHistory]="true" [enableSfdtExport]="true"></ejs-documenteditor>`
})
export class AppComponent {
    public webMcpOptions: RegisterOptions = {
        name: 'docx-editor',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
            Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
