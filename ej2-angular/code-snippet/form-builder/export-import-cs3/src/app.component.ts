import { Component } from '@angular/core';
import { FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormBuilderModule],
  template: `<ejs-form-builder [enableFileUploadImport]="true"></ejs-form-builder>`
})
export class AppComponent {}
