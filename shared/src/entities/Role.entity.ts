import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany
} from 'typeorm';
import { RolePermission } from './RolePermission.entity';
import { UserRole } from './UserRole.entity';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relations
  @OneToMany(() => UserRole, (userRole) => userRole.role, { cascade: true })
  userRoles?: UserRole[];

  @OneToMany(() => RolePermission, (rolePermission) => rolePermission.role, { cascade: true })
  rolePermissions?: RolePermission[];
}
