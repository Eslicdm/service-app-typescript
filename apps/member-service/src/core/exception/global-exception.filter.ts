import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { DuplicateEmailException } from './duplicate-email.exception';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let title = 'Internal Server Error';
    let detail = 'An unexpected error occurred';

    if (exception instanceof NotFoundException) {
      status = HttpStatus.NOT_FOUND;
      title = 'Member Not Found';
      detail = exception.message;
    } else if (exception instanceof DuplicateEmailException) {
      status = HttpStatus.CONFLICT;
      title = 'Resource Conflict';
      detail = exception.message;
    } else if (exception instanceof ForbiddenException) {
      status = HttpStatus.FORBIDDEN;
      title = 'Access Denied';
      detail = exception.message;
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      detail =
        typeof exceptionResponse === 'string'
          ? exceptionResponse
          : (exceptionResponse as any).message || exception.message;
      title = exception.name;
    } else if (exception instanceof Error) {
      detail = exception.message;
      title = exception.name;
    }

    response.status(status).json({
      type: `about:blank`,
      title,
      status,
      detail,
      instance: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}