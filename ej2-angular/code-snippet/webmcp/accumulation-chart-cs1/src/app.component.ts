import { Component, OnDestroy, ViewChild } from '@angular/core';
import { AccumulationChartModule, AccumulationLegendService, AccumulationSelectionService, ExportService } from '@syncfusion/ej2-angular-charts';
import { WebMcp, AccumulationChartWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(AccumulationChartWebMcp);

@Component({
    imports: [AccumulationChartModule],
    providers: [AccumulationLegendService, AccumulationSelectionService, ExportService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-accumulationchart #chart (loaded)="onLoaded()" title="Sales by region">
        <e-accumulation-series-collection>
            <e-accumulation-series [dataSource]="sales" xName="region" yName="sales"></e-accumulation-series>
        </e-accumulation-series-collection>
    </ejs-accumulationchart>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('chart') public chart?: object;
    private handle?: { dispose(): void };

    public sales: object[] = [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }];

    public webMcpOptions: RegisterOptions = {
        name: 'accumulation-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
            Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public onLoaded(): void {
        if (!this.handle && this.chart) {
            this.handle = WebMcp.register(this.chart, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
