import {
  ArgumentsHost,
  Catch,
  ExceptionFilter as NestExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

type ErrorPayload = {
  status?: number;
  statusCode?: number;
  message?: string | string[];
  error?: string;
  [key: string]: unknown;
};

@Catch()
export class ExceptionFilter implements NestExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse();
    const { status, payload } = this.getErrorResponse(exception);

    response.status(status).json({
      statusCode: status,
      ...payload,
    });
  }

  private getErrorResponse(exception: unknown): {
    status: number;
    payload: ErrorPayload;
  } {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();

      return {
        status,
        payload:
          typeof response === 'string'
            ? { message: response }
            : (response as ErrorPayload),
      };
    }

    const error = exception instanceof RpcException
      ? exception.getError()
      : exception;

    if (typeof error === 'string') {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        payload: { message: error },
      };
    }

    if (this.isErrorPayload(error)) {
      const status = this.getValidStatus(error.statusCode ?? error.status);

      return {
        status,
        payload: {
          ...error,
          message: error.message ?? error.error ?? 'Internal server error',
        },
      };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      payload: { message: 'Internal server error' },
    };
  }

  private isErrorPayload(value: unknown): value is ErrorPayload {
    return typeof value === 'object' && value !== null;
  }

  private getValidStatus(status?: number): number {
    return typeof status === 'number' && status >= 400 && status <= 599
      ? status
      : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
