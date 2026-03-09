import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { AppRoutingModule } from '../app/app-routing.module';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../footer/footer.component';
import { DialogComponent } from '../dialog/dialog.component';

@NgModule({
  imports: [
    CommonModule, AppRoutingModule, RouterModule
  ],
  declarations: [SidebarComponent, FooterComponent, DialogComponent], 
  exports: [SidebarComponent, FooterComponent, DialogComponent]
})
export class SharedmodulesModule { }