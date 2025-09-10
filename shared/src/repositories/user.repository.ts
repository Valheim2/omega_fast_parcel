import { Service } from "typedi";
import { DataSource, Repository } from "typeorm";
import { User } from "../entities/User.entity";

@Service()
export class UserRepository {
  private readonly repo: Repository<User>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(User);
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  findByIdWithRolesAndPermissions(userId: string) {
    return this.repo.findOne({
      where: { id: userId },
      relations: {
        userRoles: { role: { rolePermissions: { permission: true } } },
        auditLogs: false
      }
    });
  }

  create(user: Partial<User>) {
    const entity = this.repo.create(user);
    return this.repo.save(entity);
  }
}


