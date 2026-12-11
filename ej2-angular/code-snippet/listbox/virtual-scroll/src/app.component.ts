import { Component } from '@angular/core';
import { ListBoxAllModule, ListBoxComponent, VirtualScroll } from '@syncfusion/ej2-angular-dropdowns';

ListBoxComponent.Inject(VirtualScroll);

@Component({
    imports: [ListBoxAllModule],
    standalone: true,
    selector: 'app-root',
    // specifies the virtual-scroll template path
    templateUrl: 'virtual-scroll.html'
})
export class AppComponent {
    public records: { [key: string]: Object }[] = [];
    // maps the appropriate columns to the fields property
    public fields: object = { text: 'text', value: 'id' };

    constructor() {
        const firstNames: string[] = [
            'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
            'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
            'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
            'Liam', 'Ella', 'Mason'
        ];

        const lastNames: string[] = [
            'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
            'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
            'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
            'Allen', 'Young', 'King', 'Scott'
        ];

        for (let i: number = 1; i <= 150; i++) {
            this.records.push({
                id: 'emp' + i,
                text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
            });
        }
    }
}
