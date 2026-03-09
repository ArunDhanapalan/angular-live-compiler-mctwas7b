import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  links = [{href: "trizetto/member", title:"Member"},
  {href: "trizetto/billing", title:"Billing"},
  {href: "trizetto/payment", title:"Payment"},]

  constructor() { }

  ngOnInit() {
  }

}