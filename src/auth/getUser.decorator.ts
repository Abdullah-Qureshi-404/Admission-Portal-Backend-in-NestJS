import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Auth } from '../shared/entities/auth.entity';

export const GetUser = createParamDecorator(
  (data, ctx: ExecutionContext): Auth => {
    const req = ctx.switchToHttp().getRequest();
    return req.user;
  },
);
