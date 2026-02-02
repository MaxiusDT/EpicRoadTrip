import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    MatButton,
    RouterLink,
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export default class SignupComponent {
  constructor(
    private authService: AuthService,
    private _snackBar: MatSnackBar,
    private router: Router
  ) {}

  signupForm: FormGroup = new FormGroup({
    lastName: new FormControl('Last Name', [Validators.required]),
    firstName: new FormControl('First Name', [Validators.required]),
    email: new FormControl('test@test.com', [
      Validators.required,
      Validators.email,
    ]),
    password: new FormControl('testPwd123!', [Validators.required]),
    passwordConfirm: new FormControl('testPwd123!', [Validators.required]),
  });

  public register() {
    this.authService.register(this.signupForm.value)
      .subscribe((response) => {
        this._snackBar.open('Account created', 'Close', {
          duration: 2000,
        });
        this.router.navigate(['/login']);
      });
  }
}
