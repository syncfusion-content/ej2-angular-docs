import { Component } from '@angular/core';
import { QueryBuilderModule } from '@syncfusion/ej2-angular-querybuilder';
import { ColumnsModel, RuleModel } from '@syncfusion/ej2-querybuilder';
import { WebMcp, QueryBuilderWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(QueryBuilderWebMcp);

@Component({
    imports: [QueryBuilderModule, EjsWebMcpDirective],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-querybuilder #querybuilder [ejsWebMcp]="querybuilder" [webMcpOptions]="webMcpOptions" [columns]="columns" [rule]="rule"></ejs-querybuilder>`
})
export class AppComponent {
    public columns: ColumnsModel[] = [
        { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
        { field: 'City', label: 'City', type: 'string' }
    ];
    public rule: RuleModel = { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] };

    public webMcpOptions: RegisterOptions = {
        name: 'query-builder',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
            Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
