import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css'],
})
export class MemberComponent implements OnInit {
  moduleIdentity = 'Member';
  selectFeature = 'def';
  options = [
    { title: 'Indicative', link: 'indicative' },
    { title: 'Email', link: 'email' },
    { title: 'Phone', link: 'phone' },
  ];

  btns = ["New", "Save as", "Save"]

  isDialogVisible = false;

  parentComponent = this;

  constructor() {}

  ngOnInit() {}
}
