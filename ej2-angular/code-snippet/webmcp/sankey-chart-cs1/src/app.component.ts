import { Component, OnDestroy, ViewChild } from '@angular/core';
import { SankeyModule } from '@syncfusion/ej2-angular-charts';
import { SankeyNodeModel, SankeyLinkModel } from '@syncfusion/ej2-charts';
import { WebMcp, SankeyWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(SankeyWebMcp);

@Component({
    imports: [SankeyModule],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-sankey #sankey (loaded)="onLoaded()" height="350px" [nodes]="nodes" [links]="links"></ejs-sankey>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('sankey') public sankey?: object;
    private handle?: { dispose(): void };

    public nodes: SankeyNodeModel[] = [{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }];
    public links: SankeyLinkModel[] = [{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }];

    public webMcpOptions: RegisterOptions = {
        name: 'sankey-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
            Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public onLoaded(): void {
        if (!this.handle && this.sankey) {
            this.handle = WebMcp.register(this.sankey, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
