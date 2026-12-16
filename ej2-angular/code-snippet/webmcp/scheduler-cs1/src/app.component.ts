import { Component } from '@angular/core';
import { ScheduleModule, DayService, WeekService, MonthService, EventSettingsModel } from '@syncfusion/ej2-angular-schedule';
import { WebMcp, ScheduleWebMcp, EjsWebMcpDirective, RegisterOptions } from '@syncfusion/ej2-angular-webmcp';

WebMcp.Inject(ScheduleWebMcp);

@Component({
    imports: [ScheduleModule, EjsWebMcpDirective],
    providers: [DayService, WeekService, MonthService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-schedule #schedule [ejsWebMcp]="schedule" [webMcpOptions]="webMcpOptions" height="450px" [selectedDate]="selectedDate" [eventSettings]="eventSettings"></ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date(2026, 3, 6);
    public eventSettings: EventSettingsModel = {
        dataSource: [
            { Id: 1, Subject: 'Team stand-up', StartTime: new Date(2026, 3, 6, 9, 0), EndTime: new Date(2026, 3, 6, 9, 30) },
            { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 3, 7, 11, 0), EndTime: new Date(2026, 3, 7, 12, 0) },
            { Id: 3, Subject: 'Client call', StartTime: new Date(2026, 3, 8, 15, 0), EndTime: new Date(2026, 3, 8, 16, 0) }
        ]
    };

    public webMcpOptions: RegisterOptions = {
        name: 'scheduler',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['schedule.view.update'],
            Editor: ['schedule.events.create', 'schedule.events.delete', 'schedule.events.update', 'schedule.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    };
}
