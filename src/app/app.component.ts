import { Component } from '@angular/core';
import { CommonModule, AsyncPipe, JsonPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Response } from '../models/models';
import { Subject } from 'rxjs';
import { PasswordValidatorComponent } from './password-validator/password-validator.component';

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
