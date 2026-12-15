import { Component } from '@angular/core';
import { FormBuilder, InlineEditing } from '@syncfusion/ej2-form-builder';
import { FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';

FormBuilder.Inject(InlineEditing);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormBuilderModule],
  template: `<ejs-form-builder [enableInlineEditing]="true"></ejs-form-builder>`
})
export class AppComponent {}
