import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("admins")
export class Admin {
  @PrimaryGeneratedColumn("uuid") id!: string;
  @Column({ unique: true, length: 255 }) email!: string;
  @Column({ name: "password_hash", type: "text" }) passwordHash!: string;
  @Column({ name: "full_name", length: 160 }) fullName!: string;
  @Column({ name: "is_active", default: true }) isActive!: boolean;
  @CreateDateColumn({ name: "created_at", type: "timestamptz" }) createdAt!: Date;
  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" }) updatedAt!: Date;
}
