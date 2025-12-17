import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Response } from '../models/models';
import { Subject } from 'rxjs';
import { PasswordValidatorComponent } from './password-validator/password-validator.component';
import { AsyncPipe, JsonPipe } from '@angular/common';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [PasswordValidatorComponent, AsyncPipe, JsonPipe]
})
export class AppComponent {
  response = new Subject<Response>();

  data(value: Response) {
    this.response.next(value);
  }
}
