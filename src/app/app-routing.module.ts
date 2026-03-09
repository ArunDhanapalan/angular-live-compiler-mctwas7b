import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillingComponent } from '../billing/billing.component';
import { MemberComponent } from '../member/member.component';
import { Notfound404Component } from '../notfound404/notfound404.component';
import { PaymentComponent } from '../payment/payment.component';
import { HomeComponent } from '../home/home.component';
import { IndicativeComponent } from '../indicative/indicative.component';
import { EmailComponent } from '../email/email.component';
import { PhoneComponent } from '../phone/phone.component';
import { MemberhomeComponent } from '../memberhome/memberhome.component';
import { AccountsComponent } from '../accounts/accounts.component';
import { ReceiptsComponent } from '../receipts/receipts.component';
import { HistoryComponent } from '../history/history.component';
import { BillinghomeComponent } from '../billinghome/billinghome.component';
import { ServicesComponent } from '../services/services.component';
import { GatewaysComponent } from '../gateways/gateways.component';
import { TcComponent } from '../tc/tc.component';
import { PaymenthomeComponent } from '../paymenthome/paymenthome.component';

const routes: Routes = [
  {
    path: 'trizetto',
    children: [
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'member',
        component: MemberComponent,
        children: [
          { path: '', component: MemberhomeComponent },
          { path: 'indicative', component: IndicativeComponent },
          { path: 'email', component: EmailComponent },
          { path: 'phone', component: PhoneComponent },
        ],
      },
      {
        path: 'billing',
        component: BillingComponent,
        children: [
          { path: '', component: BillinghomeComponent },
          { path: 'accounts', component: AccountsComponent },
          { path: 'receipts', component: ReceiptsComponent },
          { path: 'history', component: HistoryComponent },
        ],
      },
      {
        path: 'payment',
        component: PaymentComponent,
        children: [{ path: '', component: PaymenthomeComponent },
          { path: 'services', component: ServicesComponent },
          { path: 'gateways', component: GatewaysComponent },
          { path: 'tc', component: TcComponent },
        ],
      },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'trizetto/home', pathMatch: 'full' },
  { path: '**', component: Notfound404Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
