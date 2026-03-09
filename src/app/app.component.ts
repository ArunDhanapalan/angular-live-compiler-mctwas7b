import { Component, VERSION } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.css' ]
})
export class AppComponent  {
  name = 'Angular ' + VERSION.major;
  list: [{title: "HP EliteBook", desc: "The most powerful Windows laptop."}, {title: "Apple Macbook Neo", desc: "From to-do to ta-da."},{title: "Lenovo ThinkBook", desc: "The workstation you always wanted."}]

  currentModule = '';
  currentOptions = [];
  currentBtns = [];
  currentPath = '';
  activeComponent: any;
  showDialog = false;
  submittedData: any;

  activeComp: any;
  displayDialog = false;
  formData: any;

  onRouteActivate(component: any) {
    this.activeComp = component;
    this.currentBtns = component.btns || [];
  }

  handleFooterClick(label: string) {
    if (label === 'Save' && this.activeComp?.onSubmit) {
      const data = this.activeComp.onSubmit();
      if (data) {
        this.formData = data;
        this.displayDialog = true;
      }
    }
  }
}