import { Router } from "express";
import { RegisterDto, LoginDto, VerifyEmailDto, RequestPasswordResetDto, VerifyOtpDto, ResetPasswordDto, ChangePasswordDto, validate, authorize } from "@micro/shared";
import * as ctrl from "../controllers/auth.controller";
import { authorize as requireAuth } from "@micro/shared";

const router = Router();
router.post("/register", validate({ body: RegisterDto }), ctrl.register);
router.post("/login", validate({ body: LoginDto }), ctrl.login);
router.post("/verify-email", validate({ body: VerifyEmailDto }), ctrl.verifyEmail);
router.post("/password/reset/request", validate({ body: RequestPasswordResetDto }), ctrl.requestPasswordReset);
router.post("/password/reset/verify-otp", validate({ body: VerifyOtpDto }), ctrl.verifyOtp);
router.post("/password/reset", validate({ body: ResetPasswordDto }), ctrl.resetPassword);
router.post("/password/change", requireAuth("auth", "change_password"), validate({ body: ChangePasswordDto }), ctrl.changePassword);

export default router;


