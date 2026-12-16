import { Component, OnDestroy, ViewChild } from '@angular/core';
import { StockChartModule, DateTimeService, CandleSeriesService, LineSeriesService, HiloSeriesService, SmaIndicatorService, TrendlinesService, ExportService } from '@syncfusion/ej2-angular-charts';
import { WebMcp, StockChartWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(StockChartWebMcp);

@Component({
    imports: [StockChartModule],
    providers: [DateTimeService, CandleSeriesService, LineSeriesService, HiloSeriesService, SmaIndicatorService, TrendlinesService, ExportService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-stockchart #stockChart (loaded)="onLoaded()" [primaryXAxis]="primaryXAxis" height="400px">
        <e-stockchart-series-collection>
            <e-stockchart-series [dataSource]="data" type="Candle" xName="x" open="open" high="high" low="low" close="close" volume="volume"></e-stockchart-series>
        </e-stockchart-series-collection>
    </ejs-stockchart>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('stockChart') public stockChart?: object;
    private handle?: { dispose(): void };

    public primaryXAxis: object = { valueType: 'DateTime' };
    public data: object[] = Array.from({ length: 60 }, (v: unknown, i: number) => {
        return { x: new Date(2026, 0, 1 + i), open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i, volume: 1000 + i };
    });

    public webMcpOptions: RegisterOptions = {
        name: 'stock-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.view.update'],
            Editor: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.data.replace', 'stockChart.data.update', 'stockChart.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public onLoaded(): void {
        if (!this.handle && this.stockChart) {
            this.handle = WebMcp.register(this.stockChart, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
