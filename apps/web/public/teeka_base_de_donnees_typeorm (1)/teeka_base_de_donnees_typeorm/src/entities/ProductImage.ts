import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, Index } from "typeorm";
import { Product } from "./Product";

@Entity("product_images")
@Index(["product"])
export class ProductImage {
  @PrimaryGeneratedColumn("uuid") id!: string;
  @Column({ type: "text" }) url!: string;
  @Column({ name: "alt_text", length: 255, nullable: true }) altText!: string | null;
  @Column({ name: "is_primary", default: false }) isPrimary!: boolean;
  @Column({ default: 0 }) position!: number;
  @ManyToOne(() => Product, (product) => product.images, { onDelete: "CASCADE" })
  @JoinColumn({ name: "product_id" }) product!: Product;
  @CreateDateColumn({ name: "created_at", type: "timestamptz" }) createdAt!: Date;
}
