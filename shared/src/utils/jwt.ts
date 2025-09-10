import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";

export function signJwt(
  payload: object,
  secret: string,
  options?: SignOptions
): string {
  return jwt.sign(payload as any, secret, options);
}

export function verifyJwt<T extends object = JwtPayload>(token: string, secret: string): T {
  return jwt.verify(token, secret) as T;
}


