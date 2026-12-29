import { HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthenticatedRequest } from './auth-user';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController typed request user', () => {
  const createMockResponse = () => {
    const res: Partial<Response> = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
      cookie: jest.fn().mockReturnThis(),
    };
    return res as Response;
  };

  it('reads req.user fields with full TypeScript types during auth validation', async () => {
    const usersService = {
      upsert: jest.fn().mockResolvedValue(undefined),
      changeLang: jest.fn().mockResolvedValue(undefined),
    } as unknown as UsersService;

    const controller = new UsersController(usersService);
    const res = createMockResponse();
    const req = {
      user: {
        uid: 'user-123',
        name: 'Alice',
        email: 'alice@example.com',
        picture: 'https://example.com/avatar.png',
      },
      cookies: { lang: 'en' },
      headers: {},
    } as unknown as AuthenticatedRequest;

    await controller.auth(res, req);

    expect(usersService.upsert).toHaveBeenCalledWith(
      'user-123',
      'Alice',
      'alice@example.com',
      'https://example.com/avatar.png',
    );
    expect(res.status).toHaveBeenCalledWith(HttpStatus.OK);
    expect(res.send).toHaveBeenCalledWith({ lang: 'en' });
  });

  it('augments standard Express Request with optional typed user', () => {
    const req = {
      user: { uid: 'demo-uid' },
    } as Request;

    expect(req.user?.uid).toBe('demo-uid');
  });
});
