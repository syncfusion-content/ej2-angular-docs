import { Component, OnDestroy, ViewChild } from '@angular/core';
import { ChartModule, CategoryService, ColumnSeriesService, LineSeriesService, LegendService, SelectionService } from '@syncfusion/ej2-angular-charts';
import { WebMcp, ChartWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(ChartWebMcp);

@Component({
    imports: [ChartModule],
    providers: [CategoryService, ColumnSeriesService, LineSeriesService, LegendService, SelectionService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-chart #chart (loaded)="onLoaded()" title="Monthly sales" [primaryXAxis]="primaryXAxis">
        <e-series-collection>
            <e-series [dataSource]="sales" type="Column" name="Sales" xName="month" yName="sales"></e-series>
        </e-series-collection>
    </ejs-chart>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('chart') public chart?: object;
    private handle?: { dispose(): void };

    public primaryXAxis: object = { valueType: 'Category' };
    public sales: object[] = [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }];

    public webMcpOptions: RegisterOptions = {
        name: 'chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
            Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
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
