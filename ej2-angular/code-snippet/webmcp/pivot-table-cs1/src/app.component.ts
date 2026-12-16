import { Component } from '@angular/core';
import { PivotViewModule, IDataOptions } from '@syncfusion/ej2-angular-pivotview';
import { WebMcp, PivotViewWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(PivotViewWebMcp);

@Component({
    imports: [PivotViewModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-pivotview #pivotview [ejsWebMcp]="pivotview" [webMcpOptions]="webMcpOptions" [dataSourceSettings]="dataSourceSettings" height="300"></ejs-pivotview>`
})
export class AppComponent {
    public dataSourceSettings: IDataOptions = {
        dataSource: [
            { Country: 'France', Year: 'FY 2025', Amount: 1200 },
            { Country: 'France', Year: 'FY 2026', Amount: 1500 },
            { Country: 'Germany', Year: 'FY 2025', Amount: 900 },
            { Country: 'Germany', Year: 'FY 2026', Amount: 1100 }
        ],
        rows: [{ name: 'Country' }],
        columns: [{ name: 'Year' }],
        values: [{ name: 'Amount' }]
    };

    public webMcpOptions: RegisterOptions = {
        name: 'pivot-table',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['pivot.calculatedFields.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update'],
            Editor: ['pivot.calculatedFields.update', 'pivot.data.export', 'pivot.data.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
