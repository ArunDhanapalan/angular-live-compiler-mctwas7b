import { Compiler, CompilerFactory, COMPILER_OPTIONS, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HelloComponent } from './hello.component';
import { JitCompilerFactory } from '@angular/platform-browser-dynamic';
import { BillingComponent } from '../billing/billing.component';
import { MemberComponent } from '../member/member.component';
import { PaymentComponent } from '../payment/payment.component';
import { Notfound404Component } from '../notfound404/notfound404.component';
import { HeaderComponent } from '../header/header.component';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from '../home/home.component';
import { CardComponent } from '../card/card.component';
import { CardModule } from '../card/card.module';
import { TrizettoComponentsModule } from '../trizetto-components/trizetto-components.module';
import { SharedmodulesModule } from '../sharedmodules/sharedmodules.module';
import { IndicativeComponent } from '../indicative/indicative.component';
import { EmailComponent } from '../email/email.component';

@NgModule({
  imports:      [ BrowserModule, FormsModule, AppRoutingModule, CardModule, TrizettoComponentsModule, SharedmodulesModule, ReactiveFormsModule ],
  declarations: [ AppComponent, HelloComponent, IndicativeComponent, EmailComponent ],
  bootstrap:    [ AppComponent ],
  providers: [
    { provide: COMPILER_OPTIONS, useValue: {}, multi: true },
    { provide: CompilerFactory, useClass: JitCompilerFactory, deps: [COMPILER_OPTIONS] },
    { provide: Compiler, useFactory: createCompiler, deps: [CompilerFactory] }
  ]
})
export class AppModule {
  
}

export function createCompiler(compilerFactory: CompilerFactory) {
  return compilerFactory.createCompiler();
}
