import { Component } from '@angular/core';
import { GridModule, SortService, FilterService, EditService, ToolbarService, EditSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { WebMcp, GridWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(GridWebMcp);

@Component({
    imports: [GridModule, EjsWebMcpDirective],
    providers: [SortService, FilterService, EditService, ToolbarService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-grid #grid [ejsWebMcp]="grid" [webMcpOptions]="webMcpOptions" [dataSource]="orders" [allowSorting]="true" [allowFiltering]="true"
        [editSettings]="editSettings" [toolbar]="toolbar">
        <e-columns>
            <e-column field="OrderID" headerText="Order ID" [isPrimaryKey]="true" width="100"></e-column>
            <e-column field="CustomerName" headerText="Customer" width="150"></e-column>
            <e-column field="ShipCity" headerText="Ship City" width="130"></e-column>
            <e-column field="Freight" headerText="Freight" format="C2" editType="numericedit" width="100"></e-column>
        </e-columns>
    </ejs-grid>`
})
export class AppComponent {
    public orders: object[] = [
        { OrderID: 10248, CustomerName: 'Paul Henriot', ShipCity: 'Reims', Freight: 32.38, Email: 'paul@example.com' },
        { OrderID: 10249, CustomerName: 'Karin Josephs', ShipCity: 'London', Freight: 11.61, Email: 'karin@example.com' },
        { OrderID: 10250, CustomerName: 'Mario Pontes', ShipCity: 'Rio de Janeiro', Freight: 65.83, Email: 'mario@example.com' },
        { OrderID: 10251, CustomerName: 'Mary Saveley', ShipCity: 'London', Freight: 41.34, Email: 'mary@example.com' }
    ];
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];

    public webMcpOptions: RegisterOptions = {
        name: 'orders',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['grid.columns.read', 'grid.data.read', 'grid.rows.read', 'grid.selection.update', 'grid.view.update'],
            Editor: ['grid.columns.read', 'grid.data.read', 'grid.rows.create', 'grid.rows.delete', 'grid.rows.export', 'grid.rows.read', 'grid.rows.update', 'grid.selection.update', 'grid.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
