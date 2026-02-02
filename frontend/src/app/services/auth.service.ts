import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Token } from '../interfaces/Token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private httpClient: HttpClient) {}

  public login(value: any) {
    return this.httpClient.post<{ access_token: string }>(
      '/auth/sign-in',
      value
    );
  }

  public register(value: any) {
    return this.httpClient.post('/auth/register', value);
  }

  public googleLogin() {
    return this.httpClient.get('http://localhost:3001/auth/google');
  }

  public getDecodedToken(): Token | null {
    const token = this.getToken();
    if (token) {
      return this.decodeToken(token);
    }
    return null;
  }

  private getToken() {
    return localStorage.getItem('token');
  }

  private decodeToken(token: string): any {
    try {
      return JSON.parse(
        decodeURIComponent(
          atob(token.split('.')[1].replace('-', '+').replace('_', '/'))
            .split('')
            .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
            .join('')
        )
      );
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }
}
