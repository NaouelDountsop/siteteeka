import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, Index, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Category } from "./Category";
import { Brand } from "./Brand";
import { ProductImage } from "./ProductImage";
import { ProductAttributeValue } from "./ProductAttributeValue";
import { PriceInquiry } from "./PriceInquiry";

@Entity("products")
@Index("idx_products_reference", ["reference"])
export class Product {
  @PrimaryGeneratedColumn("uuid") id!: string;
  @Column({ length: 100 }) reference!: string;
  @Column({ length: 220 }) name!: string;
  @Column({ unique: true, length: 240 }) slug!: string;
  @Column({ type: "text", nullable: true }) description!: string | null;
  @Column({ default: "UNITE", length: 60 }) unit!: string;
  // Champ interne : ne jamais l'inclure dans les réponses de l'API publique.
  @Column({ name: "internal_price", type: "numeric", precision: 14, scale: 2, nullable: true })
  internalPrice!: string | null;
  @Column({ name: "is_published", default: false }) isPublished!: boolean;
  @Column({ name: "is_featured", default: false }) isFeatured!: boolean;

  @ManyToOne(() => Category, (category) => category.products, { nullable: false, onDelete: "RESTRICT" })
  @JoinColumn({ name: "category_id" }) category!: Category;

  @ManyToOne(() => Brand, (brand) => brand.products, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "brand_id" }) brand!: Brand | null;

  @OneToMany(() => ProductImage, (image) => image.product) images!: ProductImage[];
  @OneToMany(() => ProductAttributeValue, (value) => value.product) attributes!: ProductAttributeValue[];
  @OneToMany(() => PriceInquiry, (inquiry) => inquiry.product) priceInquiries!: PriceInquiry[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" }) createdAt!: Date;
  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" }) updatedAt!: Date;
}
