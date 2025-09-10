import { NextFunction, Request, Response } from "express";
import { Container } from "typedi";
import { Jwt, ErrorType, HttpStatus, ApiResponse, User } from "..";
import { resolveJwtSecret } from "../config/auth";
import { UserRepository } from "../repositories/user.repository";

declare module "express-serve-static-core" {
    interface Request {
        currentUser?: User;
    }
}

export function authorize(requiredResource: string, requiredAction: string) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const authHeader = req.headers["authorization"] || req.headers["Authorization"];
            if (!authHeader || Array.isArray(authHeader)) {
                return res
                    .status(HttpStatus.UNAUTHORIZED)
                    .json(ApiResponse.fail("api.auth.token_missing", ErrorType.UNAUTHORIZED));
            }

            const token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader as string;
            let payload: any;
            try {
                const secret = resolveJwtSecret();
                if (!secret) {
                    return res
                        .status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .json(ApiResponse.fail("api.error.config.jwt_secret_missing", ErrorType.INTERNAL_SERVER_ERROR));
                }
                payload = Jwt.verifyJwt(token, secret);
            } catch (e) {
                return res
                    .status(HttpStatus.UNAUTHORIZED)
                    .json(ApiResponse.fail("api.auth.token_invalid", ErrorType.UNAUTHORIZED));
            }

            const userRepo = Container.get(UserRepository);
            const user = await userRepo.findByIdWithRolesAndPermissions(payload.sub as string);
            if (!user) {
                return res
                    .status(HttpStatus.UNAUTHORIZED)
                    .json(ApiResponse.fail("api.auth.user_not_found", ErrorType.UNAUTHORIZED));
            }

            const hasPermission = (user.userRoles || []).some(ur =>
                (ur.role?.rolePermissions || []).some(rp =>
                    rp.permission?.isActive &&
                    rp.permission.resource === requiredResource &&
                    rp.permission.action === requiredAction
                )
            );

            if (!hasPermission) {
                return res
                    .status(HttpStatus.FORBIDDEN)
                    .json(ApiResponse.fail("api.auth.permission_denied", ErrorType.FORBIDDEN));
            }

            req.currentUser = user;
            return next();
        } catch (err) {
            return res
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .json(ApiResponse.fail("api.error.internal", ErrorType.INTERNAL_SERVER_ERROR));
        }
    };
}


