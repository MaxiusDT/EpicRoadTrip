import { Component, OnInit } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

/**
 * The component for the authentication.
 * @class AuthComponent
 * @constructor - Creates a new authentication component.
 * @param router - The router for the application.
 * @param authService - The service for authenticating users.
 * @param _snackBar - The snack bar for displaying messages.
 * @method login - Logs the user in.
 */
@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    NgOptimizedImage,
    ReactiveFormsModule,
  ],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export default class AuthComponent implements OnInit {
  constructor(
    private router: Router,
    private authService: AuthService,
    private _snackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}

  loginForm = new FormGroup({
    email: new FormControl('test@test.com', [
      Validators.email,
      Validators.required,
    ]),
    password: new FormControl('testPwd123!', [Validators.required]),
  });

  ngOnInit(): void {
    if (
      this.route.routeConfig &&
      this.route.routeConfig.data &&
      this.route.routeConfig.data['logout'] === true
    ) {
      localStorage.removeItem('token');
    }
  }

  /**
   * Logs the user in.
   * @returns A message indicating whether the user is logged in.
   * @throws An error if the user cannot be logged in.
   * @method login - Logs the user in.
   * @param loginForm - The form containing the user's login information.
   * @param authService - The service for authenticating users.
   */
  public login() {
    this.authService.login(this.loginForm.value).subscribe({
      next: (value: { access_token: string }) => {
        localStorage.setItem('token', value.access_token);
        this.router.navigate(['']);
        this._snackBar.open('Connecté !', 'Fermer');
      },
      error: (err: any) => {
        this._snackBar.open('Connexion impossible...', 'Fermer');
      },
    });
  }

  /**
   * Logs the user in using Google.
   * @method googleLogin - Logs the user in using Google.
   */
  googleLogin() {
    this.authService.googleLogin().subscribe({
      next: (value: any) => {
        this.router.navigate(['']);
        this._snackBar.open('Connecté !', 'Fermer');
      },
      error: (err: any) => {
        this._snackBar.open('Connexion impossible...', 'Fermer');
      },
    });
  }
}
