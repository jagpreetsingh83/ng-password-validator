import { BrowserModule } from '@angular/platform-browser';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';


import { PasswordValidatorComponent } from './password-validator/password-validator.component';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, PasswordValidatorComponent],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
