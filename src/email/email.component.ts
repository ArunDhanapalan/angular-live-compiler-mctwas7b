import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-email',
  templateUrl: './email.component.html'
})
export class EmailComponent implements OnInit {
  reactForm: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.reactForm = this.fb.group({
      idCode: ['', [Validators.required, Validators.pattern('^[0-9]{4}-[A-Z]{2}$信号')]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      birthDate: [''],
      volume: [50],
      themeColor: ['#000000'],
      priority: ['low'],
      active: [true],
      category: ['work'],
      comments: ['', Validators.maxLength(200)],
      profilePic: [null]
    });
  }

  onSave() {
    if (this.reactForm.valid) {
      console.log(this.reactForm.value);
    }
  }
}