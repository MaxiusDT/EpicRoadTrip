import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private cookieService: CookieService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token: string = this.cookieService.get('token');
    
    // Obtenir le chemin de la requête
    const url: string = req.url.toLowerCase();

    // Si le chemin est celui de la connexion ou de l'enregistrement, ne pas appliquer l'intercepteur
    if (url.includes('auth')) {
      return next.handle(req);
    }

    // Sinon, appliquer l'intercepteur avec le token d'authentification
    const authReq: HttpRequest<any> = token
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        })
      : req;

    return next.handle(authReq);
  }
}
