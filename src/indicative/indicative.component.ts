import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-indicative',
  templateUrl: './indicative.component.html'
})
export class IndicativeComponent {
  @ViewChild('tempForm') tempForm: NgForm;

  moduleIdentity = 'Member';
  options = [{ title: 'Indicative', link: 'indicative' }];
  btns = ['New', 'Save'];

  onSubmit() {
    this.tempForm.control.markAllAsTouched();
    if (this.tempForm.valid) {
      return this.tempForm.value;
    }
    return null;
  }
}