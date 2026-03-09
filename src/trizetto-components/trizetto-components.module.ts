import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BillingComponent } from '../billing/billing.component';
import { CardComponent } from '../card/card.component';
import { HeaderComponent } from '../header/header.component';
import { HomeComponent } from '../home/home.component';
import { MemberComponent } from '../member/member.component';
import { Notfound404Component } from '../notfound404/notfound404.component';
import { PaymentComponent } from '../payment/payment.component';
import { AppRoutingModule } from '../app/app-routing.module';
import { CardModule } from '../card/card.module';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { SharedmodulesModule } from '../sharedmodules/sharedmodules.module';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { IndicativeComponent } from '../indicative/indicative.component';
import { EmailComponent } from '../email/email.component';

@NgModule({
  imports: [
    CommonModule,
    AppRoutingModule,
    CardModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    SharedmodulesModule,
  ],
  declarations: [
    BillingComponent,
    HeaderComponent,
    HomeComponent,
    MemberComponent,
    Notfound404Component,
    PaymentComponent
  ],
  exports: [
    BillingComponent,
    HeaderComponent,
    HomeComponent,
    MemberComponent,
    Notfound404Component,
    PaymentComponent,
  ],
})
export class TrizettoComponentsModule {}
