import { Request } from 'express';

export interface User {
  id: number;
  role: string;
}

export interface RequestWithUser extends Request {
  user?: User;
}
