import { SetMetadata } from '@nestjs/common';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Decorator to mark routes as public (no authentication required)
 */
export const Public = () => SetMetadata('isPublic', true);

/**
 * Decorator to specify required roles for a route
 * @param roles - Array of role names (e.g., ['manager', 'admin'])
 */
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

/**
 * Decorator to get the current user from the request
 */
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

/**
 * Decorator to get the user ID (sub claim) from JWT
 */
export const UserId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user?.userId;
  },
);