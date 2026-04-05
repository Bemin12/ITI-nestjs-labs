import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = request.headers.authorization;

    if (!token || token !== 'mysecrettoken') {
      throw new UnauthorizedException('Invalid or missing token');
    }

    request.user = { id: '1', name: 'Bemin', roles: ['admin'] };

    return true;
  }
}
