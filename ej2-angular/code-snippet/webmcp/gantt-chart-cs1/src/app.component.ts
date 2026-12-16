import { Component } from '@angular/core';
import { GanttModule, SelectionService } from '@syncfusion/ej2-angular-gantt';
import { WebMcp, GanttWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(GanttWebMcp);

@Component({
    imports: [GanttModule, EjsWebMcpDirective],
    providers: [SelectionService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-gantt #control [ejsWebMcp]="control" [webMcpOptions]="webMcpOptions" height="350px" [dataSource]="tasks" [taskFields]="taskFields"
        [projectStartDate]="projectStartDate" [projectEndDate]="projectEndDate"></ejs-gantt>`
})
export class AppComponent {
    public tasks: object[] = [
        { TaskID: 1, TaskName: 'Project', StartDate: new Date('2026-04-01'), subtasks: [
            { TaskID: 2, TaskName: 'Design', StartDate: new Date('2026-04-01'), Duration: 3, Progress: 50 },
            { TaskID: 3, TaskName: 'Build', StartDate: new Date('2026-04-06'), Duration: 4, Progress: 0, Predecessor: '2FS' }
        ] }
    ];
    public taskFields: object = {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration',
        progress: 'Progress', dependency: 'Predecessor', child: 'subtasks'
    };
    public projectStartDate: Date = new Date('2026-03-30');
    public projectEndDate: Date = new Date('2026-04-30');

    public webMcpOptions: RegisterOptions = {
        name: 'gantt-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['gantt.columns.read', 'gantt.history.read', 'gantt.tasks.read', 'gantt.view.update'],
            Editor: ['gantt.columns.read', 'gantt.dependencies.update', 'gantt.history.read', 'gantt.history.update', 'gantt.tasks.create', 'gantt.tasks.delete', 'gantt.tasks.export', 'gantt.tasks.read', 'gantt.tasks.update', 'gantt.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
