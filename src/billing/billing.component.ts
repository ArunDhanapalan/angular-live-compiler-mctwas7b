import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.css']
})
export class BillingComponent implements OnInit {

  moduleIdentity = 'Billing';
  options = [
    { title: 'Accounts', link: 'accounts' },
    { title: 'Receipts', link: 'receipts' },
    { title: 'History', link: 'history' },
  ];

  btns = ["New", "Generate", "Submit"]

  constructor() { }

  ngOnInit() {
  }

}