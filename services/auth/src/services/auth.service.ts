import { Service } from "typedi";
import { UserRepository } from "@micro/shared";
import { Password, Jwt, ErrorType, AuditLogService, AuditAction } from "@micro/shared";

@Service()
export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly audit: AuditLogService
  ) {}

  async register(email: string, password: string, firstName: string, lastName: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error(ErrorType.EMAIL_IN_USE);
    const passwordHash = await Password.hashPassword(password);
    const user = await this.users.create({ email, password: passwordHash, firstName, lastName });
    await this.audit.log(AuditAction.USER_REGISTERED, user.id, { email });
    return { id: user.id, email: user.email };
  }

  async login(email: string, password: string, jwtSecret: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new Error(ErrorType.INVALID_CREDENTIALS);
    const ok = await Password.comparePassword(password, user.password);
    if (!ok) throw new Error(ErrorType.INVALID_CREDENTIALS);
    const token = Jwt.signJwt({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: "2h" });
    await this.audit.log(AuditAction.USER_LOGIN, user.id, {});
    return { token };
  }

  async verifyEmail(token: string) {
    // TODO: verify token and mark emailVerified
    return;
  }

  async requestPasswordReset(email: string) {
    // TODO: generate reset token + OTP, send to user via email
    return;
  }

  async verifyResetOtp(token: string, otp: string) {
    // TODO: verify OTP for given token
    return;
  }

  async resetPassword(token: string, otp: string, newPassword: string) {
    // TODO: verify token+otp, set new hashed password
    return;
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.users.findByIdWithRolesAndPermissions(userId);
    if (!user) throw new Error(ErrorType.INVALID_CREDENTIALS);
    const ok = await Password.comparePassword(oldPassword, user.password);
    if (!ok) throw new Error(ErrorType.INVALID_CREDENTIALS);
    const passwordHash = await Password.hashPassword(newPassword);
    (user as any).password = passwordHash;
    await (this.users as any).create(user); // reuse save
    await this.audit.log(AuditAction.PASSWORD_CHANGED, user.id, {});
    return;
  }
}


