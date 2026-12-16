import { Component } from '@angular/core';
import { GridModule, SortService, FilterService, PageService, EditService, EditSettingsModel } from '@syncfusion/ej2-angular-grids';
import { WebMcp, GridWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(GridWebMcp);

@Component({
    imports: [GridModule, EjsWebMcpDirective],
    providers: [SortService, FilterService, PageService, EditService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-grid #grid [ejsWebMcp]="grid" [webMcpOptions]="webMcpOptions" [dataSource]="orders" [allowSorting]="true" [allowFiltering]="true" [allowPaging]="true" [editSettings]="editSettings">
        <e-columns>
            <e-column field="OrderID" headerText="Order ID" [isPrimaryKey]="true" width="100"></e-column>
            <e-column field="CustomerName" headerText="Customer" width="150"></e-column>
            <e-column field="ShipCity" headerText="Ship City" width="130"></e-column>
            <e-column field="Freight" headerText="Freight" format="C2" width="100"></e-column>
        </e-columns>
    </ejs-grid>`
})
export class AppComponent {
    public editSettings: EditSettingsModel = { allowEditing: true };
    public orders: object[] = [
        { OrderID: 10248, CustomerName: 'Paul Henriot', ShipCity: 'Reims', Freight: 32.38, Email: 'paul@example.com' },
        { OrderID: 10249, CustomerName: 'Karin Josephs', ShipCity: 'London', Freight: 11.61, Email: 'karin@example.com' },
        { OrderID: 10250, CustomerName: 'Mario Pontes', ShipCity: 'Rio de Janeiro', Freight: 65.83, Email: 'mario@example.com' },
        { OrderID: 10251, CustomerName: 'Mary Saveley', ShipCity: 'London', Freight: 41.34, Email: 'mary@example.com' }
    ];

    public webMcpOptions: RegisterOptions = {
        name: 'orders',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Editor: ['grid.data.read', 'grid.view.update', 'grid.rows.update']
        },
        fields: { OrderID: 'public', CustomerName: 'public', ShipCity: 'public', Freight: 'public' },
        onApprove: async (request) => confirm(`Allow ${request.tool} on ${request.affectedCount} item(s)?`)
    };
}
