import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { CronLog } from "./CronLog.entity";

@Entity("cron_jobs")
export class CronJob {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 150, unique: true })
  name!: string;

  @Column({ type: "text", nullable: true })
  description?: string;

  @Column({ type: "varchar", length: 120 })
  schedule!: string; // cron expression

  @Column({ type: "varchar", length: 255 })
  task!: string; // identifier of task handler

  @Column({ type: "boolean", default: true })
  enabled!: boolean;

  @Column({ type: "json", nullable: true })
  config?: any;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => CronLog, (log) => log.job, { cascade: true })
  logs?: CronLog[];
}


