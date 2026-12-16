import { Component, OnDestroy, ViewChild } from '@angular/core';
import { MapsModule, ZoomService, SelectionService, MarkerService } from '@syncfusion/ej2-angular-maps';
import { WebMcp, MapsWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(MapsWebMcp);

@Component({
    imports: [MapsModule],
    providers: [ZoomService, SelectionService, MarkerService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-maps #control (loaded)="onLoaded()" [zoomSettings]="zoomSettings" [layers]="layers"></ejs-maps>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('control') public control?: object;
    private handle?: { dispose(): void };

    public zoomSettings: object = { enable: true };
    public layers: object[] = [{
        shapeData: {
            type: 'FeatureCollection',
            features: [
                { type: 'Feature', properties: { name: 'North' }, geometry: { type: 'Polygon', coordinates: [[[0, 20], [40, 20], [40, 50], [0, 50], [0, 20]]] } },
                { type: 'Feature', properties: { name: 'South' }, geometry: { type: 'Polygon', coordinates: [[[0, -10], [40, -10], [40, 18], [0, 18], [0, -10]]] } }
            ]
        },
        shapePropertyPath: 'name',
        shapeDataPath: 'region',
        dataSource: [{ region: 'North', sales: 120 }, { region: 'South', sales: 80 }],
        shapeSettings: { colorValuePath: 'sales', colorMapping: [{ from: 0, to: 100, color: '#90caf9' }, { from: 101, to: 200, color: '#1e88e5' }] },
        markerSettings: [{ visible: true, dataSource: [{ latitude: 35, longitude: 20, name: 'Office' }] }]
    }];

    public webMcpOptions: RegisterOptions = {
        name: 'maps',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['maps.data.read', 'maps.layers.read', 'maps.layers.update', 'maps.selection.update', 'maps.view.update'],
            Editor: ['maps.data.read', 'maps.data.update', 'maps.layers.create', 'maps.layers.delete', 'maps.layers.read', 'maps.layers.update', 'maps.map.export', 'maps.markers.create', 'maps.markers.delete', 'maps.markers.update', 'maps.selection.update', 'maps.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public onLoaded(): void {
        if (!this.handle && this.control) {
            this.handle = WebMcp.register(this.control, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
