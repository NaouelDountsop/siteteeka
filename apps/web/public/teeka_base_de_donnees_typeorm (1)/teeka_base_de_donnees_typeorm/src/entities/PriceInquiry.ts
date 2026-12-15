import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, Index } from "typeorm";
import { Product } from "./Product";

export type PriceInquiryStatus = "NEW" | "IN_PROGRESS" | "ANSWERED" | "CLOSED";

@Entity("price_inquiries")
@Index(["status"])
export class PriceInquiry {
  @PrimaryGeneratedColumn("uuid") id!: string;
  @ManyToOne(() => Product, (product) => product.priceInquiries, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "product_id" }) product!: Product;
  @Column({ name: "full_name", length: 160 }) fullName!: string;
  @Column({ length: 255, nullable: true }) email!: string | null;
  @Column({ length: 40 }) phone!: string;
  @Column({ type: "text", nullable: true }) message!: string | null;
  @Column({ length: 20, default: "NEW" }) status!: PriceInquiryStatus;
  @Column({ name: "admin_note", type: "text", nullable: true }) adminNote!: string | null;
  @CreateDateColumn({ name: "created_at", type: "timestamptz" }) createdAt!: Date;
  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" }) updatedAt!: Date;
}
