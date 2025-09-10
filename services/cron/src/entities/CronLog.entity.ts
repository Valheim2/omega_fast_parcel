import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { CronJob } from "./CronJob.entity";

@Entity("cron_logs")
export class CronLog {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  jobId!: string;

  @Column({ type: "timestamp" })
  runAt!: Date;

  @Column({ type: "varchar", length: 20 })
  status!: "SUCCESS" | "FAILURE";

  @Column({ type: "text", nullable: true })
  output?: string;

  @ManyToOne(() => CronJob, (job) => job.logs, { onDelete: "CASCADE" })
  @JoinColumn({ name: "jobId" })
  job!: CronJob;
}


