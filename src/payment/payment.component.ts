import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  moduleIdentity = 'Payment';
  selectFeature = 'def';
  options = [
    { title: 'Services', link: 'services' },
    { title: 'Gateways', link: 'gateways' },
    { title: 'T&C', link: 'tc' },
  ];

  btns = ["New", "Save as", "Pay", "Submit"]

  constructor() { }

  ngOnInit() {
  }

}