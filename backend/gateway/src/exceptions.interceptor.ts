import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  InternalServerErrorException,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { RpcException } from '@nestjs/microservices';

//TODO: Needs to fix to convert Exception of Micro-service to HTTP Exception
/**
 * Interceptor to catch exceptions and convert them to appropriate HTTP exceptions.
 */
@Injectable()
export class ExceptionInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((error) => {
        if (error instanceof RpcException) {
          // Convertir RpcException en une exception HTTP appropriée
          const errorDetails = error.getError() as any;
          // Propager l'exception en tant que HttpException avec le message d'erreur et le statut original
          return throwError(
            () => new HttpException(errorDetails.message, errorDetails.status),
          );
        }

        return throwError(
          () =>
            new InternalServerErrorException('An unexpected error occurred'),
        );
      }),
    );
  }
}
