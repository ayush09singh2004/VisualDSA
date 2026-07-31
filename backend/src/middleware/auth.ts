import { Request, Response, NextFunction } from 'express';
import { User, IUser } from '../models/User';
import { verifyToken } from '../utils/generateToken';
import { sendError } from '../utils/apiResponse';

export interface AuthRequest extends Request {
  user?: IUser;
}

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token: string | undefined;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      sendError(res, 401, 'Not authorized, no token provided');
      return;
    }

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);

    if (!user) {
      sendError(res, 401, 'Not authorized, user not found');
      return;
    }

    req.user = user;
    next();
  } catch {
    sendError(res, 401, 'Not authorized, token invalid or expired');
  }
};
