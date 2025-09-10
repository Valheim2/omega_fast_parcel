import { z } from "zod";

export const RegisterDto = z.object({
  email: z
    .string({ required_error: "api.validation.email.required" })
    .email("api.validation.email.invalid"),
  password: z
    .string({ required_error: "api.validation.password.required" })
    .min(8, "api.validation.password.min"),
  firstName: z
    .string({ required_error: "api.validation.firstName.required" })
    .min(1, "api.validation.firstName.min"),
  lastName: z
    .string({ required_error: "api.validation.lastName.required" })
    .min(1, "api.validation.lastName.min")
});

export type RegisterDtoInput = z.infer<typeof RegisterDto>;

export const LoginDto = z.object({
  email: z
    .string({ required_error: "api.validation.email.required" })
    .email("api.validation.email.invalid"),
  password: z
    .string({ required_error: "api.validation.password.required" })
    .min(8, "api.validation.password.min")
});

export type LoginDtoInput = z.infer<typeof LoginDto>;

export const VerifyEmailDto = z.object({
  token: z.string({ required_error: "api.validation.token.required" }).min(1, "api.validation.token.min")
});

export type VerifyEmailDtoInput = z.infer<typeof VerifyEmailDto>;

export const RequestPasswordResetDto = z.object({
  email: z
    .string({ required_error: "api.validation.email.required" })
    .email("api.validation.email.invalid")
});

export type RequestPasswordResetDtoInput = z.infer<typeof RequestPasswordResetDto>;

export const VerifyOtpDto = z.object({
  token: z.string({ required_error: "api.validation.token.required" }),
  otp: z.string({ required_error: "api.validation.otp.required" }).length(6, "api.validation.otp.length")
});

export type VerifyOtpDtoInput = z.infer<typeof VerifyOtpDto>;

export const ResetPasswordDto = z.object({
  token: z.string({ required_error: "api.validation.token.required" }),
  otp: z.string({ required_error: "api.validation.otp.required" }).length(6, "api.validation.otp.length"),
  password: z
    .string({ required_error: "api.validation.password.required" })
    .min(8, "api.validation.password.min")
});

export type ResetPasswordDtoInput = z.infer<typeof ResetPasswordDto>;

export const ChangePasswordDto = z.object({
  oldPassword: z.string({ required_error: "api.validation.password.required" }).min(8, "api.validation.password.min"),
  newPassword: z.string({ required_error: "api.validation.password.required" }).min(8, "api.validation.password.min")
});

export type ChangePasswordDtoInput = z.infer<typeof ChangePasswordDto>;


