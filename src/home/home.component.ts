import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  list = [];
  constructor() {
    this.list = [{title: "TriZetto Facets CAS", desc: "Explore the AI-powered, cloud-native platform to streamline health operations."}, {title: "TriZetto Third Party Admin Solution", desc: "Critical capabilities necessary to efficiently administer self-funded plans."},{title: "TriZetto Facets Workflow", desc: "Ensures real-time delivery of claims and customer service tasks to minimize operational bottlenecks."}];
  }

  ngOnInit() {
  }

}