import { SignOptions, sign, verify } from 'jsonwebtoken';
import { env } from '../config/env';

export interface JwtPayload {
  id: string;
}

export const generateToken = (id: string): string => {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  };
  return sign({ id }, env.jwtSecret, options);
};

export const verifyToken = (token: string): JwtPayload => {
  return verify(token, env.jwtSecret) as JwtPayload;
};
