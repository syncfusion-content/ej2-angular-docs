import { Component, ViewChild } from '@angular/core';
import { ImageEditorModule, ImageEditorComponent } from '@syncfusion/ej2-angular-image-editor';
import { WebMcp, ImageEditorWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(ImageEditorWebMcp);

@Component({
    imports: [ImageEditorModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-imageeditor #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" height="420px" (created)="openImage()"></ejs-imageeditor>`
})
export class AppComponent {
    @ViewChild('control') public editor?: ImageEditorComponent;

    public webMcpOptions: RegisterOptions = {
        name: 'image',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['imageeditor.image.read', 'imageeditor.redactions.read', 'imageeditor.shapes.read', 'imageeditor.view.update'],
            Editor: ['imageeditor.history.update', 'imageeditor.image.export', 'imageeditor.image.open', 'imageeditor.image.read', 'imageeditor.image.reset', 'imageeditor.image.update', 'imageeditor.redactions.delete', 'imageeditor.redactions.read', 'imageeditor.redactions.update', 'imageeditor.shapes.delete', 'imageeditor.shapes.read', 'imageeditor.shapes.update', 'imageeditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public openImage(): void {
        this.editor?.open('https://ej2.syncfusion.com/demos/src/image-editor/images/bridge.png');
    }
}
