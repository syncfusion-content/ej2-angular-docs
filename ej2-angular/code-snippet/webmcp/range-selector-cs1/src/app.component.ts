import { Component, OnDestroy, ViewChild } from '@angular/core';
import { RangeNavigatorModule, DateTimeService, AreaSeriesService, PeriodSelectorService } from '@syncfusion/ej2-angular-charts';
import { WebMcp, RangeNavigatorWebMcp, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(RangeNavigatorWebMcp);

@Component({
    imports: [RangeNavigatorModule],
    providers: [DateTimeService, AreaSeriesService, PeriodSelectorService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-rangenavigator #rangenavigator (loaded)="onLoaded()" valueType="DateTime">
        <e-rangenavigator-series-collection>
            <e-rangenavigator-series type="Area" xName="x" yName="y" [dataSource]="data"></e-rangenavigator-series>
        </e-rangenavigator-series-collection>
    </ejs-rangenavigator>`
})
export class AppComponent implements OnDestroy {
    // Chart-type components finish drawing after the view is ready, so register them in their 'loaded' event.
    @ViewChild('rangenavigator') public rangenavigator?: object;
    private handle?: { dispose(): void };

    public data: object[] = Array.from({ length: 90 }, (v: unknown, i: number) => {
        return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
    });

    public webMcpOptions: RegisterOptions = {
        name: 'range-selector',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
            Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };

    public onLoaded(): void {
        if (!this.handle && this.rangenavigator) {
            this.handle = WebMcp.register(this.rangenavigator, this.webMcpOptions);
        }
    }

    public ngOnDestroy(): void {
        this.handle?.dispose();
    }
}
