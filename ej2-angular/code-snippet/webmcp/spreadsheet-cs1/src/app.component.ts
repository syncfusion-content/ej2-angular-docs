import { Component } from '@angular/core';
import { SpreadsheetAllModule, SheetModel } from '@syncfusion/ej2-angular-spreadsheet';
import { WebMcp, SpreadsheetWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(SpreadsheetWebMcp);

@Component({
    imports: [SpreadsheetAllModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-spreadsheet #spreadsheet [ejsWebMcp]="spreadsheet" [webMcpOptions]="webMcpOptions" [sheets]="sheets" height="400px"></ejs-spreadsheet>`
})
export class AppComponent {
    public sheets: SheetModel[] = [{
        name: 'Price Details',
        rows: [
            { cells: [{ value: 'Item' }, { value: 'Price' }] },
            { cells: [{ value: 'Shoes' }, { value: '10' }] },
            { cells: [{ value: 'Hat' }, { value: '5' }] }
        ]
    }];

    public webMcpOptions: RegisterOptions = {
        name: 'spreadsheet',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['spreadsheet.cells.read', 'spreadsheet.formulas.read', 'spreadsheet.sheets.read', 'spreadsheet.view.update'],
            Editor: ['spreadsheet.cells.read', 'spreadsheet.cells.update', 'spreadsheet.charts.create', 'spreadsheet.clipboard.read', 'spreadsheet.clipboard.write', 'spreadsheet.export.run', 'spreadsheet.format.update', 'spreadsheet.formulas.read', 'spreadsheet.sheets.create', 'spreadsheet.sheets.read', 'spreadsheet.structure.delete', 'spreadsheet.structure.update', 'spreadsheet.validation.update', 'spreadsheet.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
