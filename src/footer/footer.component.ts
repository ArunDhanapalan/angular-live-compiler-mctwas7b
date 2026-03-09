import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  @Input() btns: string[] = [];
  showDialog = false;

  @Output() btnClick = new EventEmitter<string>();

  toggleDialog() {
    this.showDialog = !this.showDialog;
  }
}