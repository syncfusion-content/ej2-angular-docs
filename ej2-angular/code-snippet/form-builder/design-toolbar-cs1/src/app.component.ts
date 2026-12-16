import { Component } from '@angular/core';
import { FormBuilderModule } from '@syncfusion/ej2-angular-form-builder';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormBuilderModule],
  template: `<ejs-form-builder [designToolbarSettings]="designToolbarSettings"></ejs-form-builder>`
})
export class AppComponent {
  public designToolbarSettings: { orientation: 'Vertical'; position: 'TopRight' } = {
    orientation: 'Vertical',
    position: 'TopRight'
  };
}
