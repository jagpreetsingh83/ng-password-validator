import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { AppComponent } from './app.component';
import { PasswordValidatorComponent } from './password-validator/password-validator.component';

@NgModule({
  declarations: [],
  imports: [BrowserModule, AppComponent, PasswordValidatorComponent],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
