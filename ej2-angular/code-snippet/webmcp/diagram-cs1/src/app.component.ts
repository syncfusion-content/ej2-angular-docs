import { Component } from '@angular/core';
import { DiagramModule, NodeModel, ConnectorModel } from '@syncfusion/ej2-angular-diagrams';
import { WebMcp, DiagramWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(DiagramWebMcp);

@Component({
    imports: [DiagramModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-diagram #diagram [ejsWebMcp]="diagram" [webMcpOptions]="webMcpOptions" width="100%" height="400px" [nodes]="nodes" [connectors]="connectors"></ejs-diagram>`
})
export class AppComponent {
    public nodes: NodeModel[] = [
        { id: 'start', offsetX: 150, offsetY: 80, width: 120, height: 50, annotations: [{ content: 'Start' }] },
        { id: 'review', offsetX: 150, offsetY: 200, width: 120, height: 50, annotations: [{ content: 'Review' }] }
    ];
    public connectors: ConnectorModel[] = [{ id: 'link1', sourceID: 'start', targetID: 'review' }];

    public webMcpOptions: RegisterOptions = {
        name: 'diagram',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['diagram.content.read', 'diagram.selection.update', 'diagram.view.update'],
            Editor: ['diagram.annotations.update', 'diagram.clipboard.update', 'diagram.connectors.create', 'diagram.content.export', 'diagram.content.load', 'diagram.content.read', 'diagram.history.delete', 'diagram.history.update', 'diagram.layers.update', 'diagram.layout.update', 'diagram.nodes.create', 'diagram.objects.delete', 'diagram.objects.update', 'diagram.ports.update', 'diagram.selection.update', 'diagram.settings.update', 'diagram.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
