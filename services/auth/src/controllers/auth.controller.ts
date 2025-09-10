import { Request, Response, NextFunction } from "express";
import { Container } from "typedi";
import { AuthService } from "../services/auth.service";
import { env } from "../config/env";
import { ApiResponse, ErrorType, HttpStatus } from "@micro/shared";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { email, password, firstName, lastName } = req.body || {};
    const user = await service.register(email, password, firstName, lastName);
    return res.status(HttpStatus.CREATED).json(ApiResponse.created(user, "api.user.registered"));
  } catch (err: any) {
    if (typeof err?.message === "string" && err.message === ErrorType.EMAIL_IN_USE) {
      return res
        .status(HttpStatus.CONFLICT)
        .json(ApiResponse.fail("api.user.email_already_used", ErrorType.EMAIL_IN_USE));
    }
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json(ApiResponse.fail("api.error.internal", ErrorType.INTERNAL_SERVER_ERROR, { cause: err?.message }));
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { email, password } = req.body || {};
    const result = await service.login(email, password, env.jwtSecret);
    return res.json(ApiResponse.ok(result, "api.user.login"));
  } catch (err: any) {
    if (typeof err?.message === "string" && err.message === ErrorType.INVALID_CREDENTIALS) {
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json(ApiResponse.fail("api.auth.invalid_credentials", ErrorType.INVALID_CREDENTIALS));
    }
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json(ApiResponse.fail("api.error.internal", ErrorType.INTERNAL_SERVER_ERROR, { cause: err?.message }));
  }
};

export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { token } = req.body || {};
    await service.verifyEmail(token);
    return res.json(ApiResponse.ok({}, "api.user.email_verified"));
  } catch (err: any) {
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.fail("api.user.email_verification_failed", ErrorType.VALIDATION_ERROR));
  }
};

export const requestPasswordReset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { email } = req.body || {};
    await service.requestPasswordReset(email);
    return res.json(ApiResponse.ok({}, "api.auth.reset_requested"));
  } catch (err: any) {
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.fail("api.auth.reset_request_failed", ErrorType.VALIDATION_ERROR));
  }
};

export const verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { token, otp } = req.body || {};
    await service.verifyResetOtp(token, otp);
    return res.json(ApiResponse.ok({}, "api.auth.otp_verified"));
  } catch (err: any) {
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.fail("api.auth.otp_invalid", ErrorType.VALIDATION_ERROR));
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { token, otp, password } = req.body || {};
    await service.resetPassword(token, otp, password);
    return res.json(ApiResponse.ok({}, "api.auth.password_reset_success"));
  } catch (err: any) {
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.fail("api.auth.password_reset_failed", ErrorType.VALIDATION_ERROR));
  }
};

export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = Container.get(AuthService);
    const { oldPassword, newPassword } = req.body || {};
    await service.changePassword(req.currentUser!.id, oldPassword, newPassword);
    return res.json(ApiResponse.ok({}, "api.auth.password_changed"));
  } catch (err: any) {
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.fail("api.auth.password_change_failed", ErrorType.VALIDATION_ERROR));
  }
};


