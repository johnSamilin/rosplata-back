import { Request } from 'express';

export interface AuthUser {
  uid: string;
  name?: string;
  email?: string;
  picture?: string;
  [key: string]: unknown;
}

export interface AuthenticatedRequest extends Request {
  user: AuthUser;
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: AuthUser;
  }
}
