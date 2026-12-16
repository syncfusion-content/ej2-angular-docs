import { Component } from '@angular/core';
import { RichTextEditorModule, ToolbarService, LinkService, ImageService, HtmlEditorService, QuickToolbarService } from '@syncfusion/ej2-angular-richtexteditor';
import { WebMcp, RichTextEditorWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(RichTextEditorWebMcp);

@Component({
    imports: [RichTextEditorModule, EjsWebMcpDirective],
    providers: [ToolbarService, LinkService, ImageService, HtmlEditorService, QuickToolbarService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-richtexteditor #editor [ejsWebMcp]="editor" [webMcpOptions]="webMcpOptions" [value]="value"></ejs-richtexteditor>`
})
export class AppComponent {
    public value: string = '<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>';

    public webMcpOptions: RegisterOptions = {
        name: 'rich-text-editor',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
            Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
