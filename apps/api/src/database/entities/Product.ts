import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  JoinColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from './Category';
import { Brand } from './Brand';
import { ProductImage } from './ProductImage';
import { ProductAttributeValue } from './ProductAttributeValue';
import { PriceInquiry } from './PriceInquiry';

@Entity('products')
@Index('idx_products_reference', ['reference'])
export class Product {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'varchar', length: 100 }) reference!: string;
  @Column({ type: 'varchar', length: 220 }) name!: string;
  @Column({ type: 'varchar', unique: true, length: 240 }) slug!: string;
  @Column({ type: 'text', nullable: true }) description!: string | null;
  @Column({ type: 'varchar', default: 'UNITE', length: 60 }) unit!: string;
  @Column({
    name: 'internal_price',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
    select: false,
  })
  internalPrice!: string | null;
  @Column({ name: 'is_published', type: 'boolean', default: false }) isPublished!: boolean;
  @Column({ name: 'is_featured', type: 'boolean', default: false }) isFeatured!: boolean;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'category_id' })
  category!: Category;

  @ManyToOne(() => Brand, (brand) => brand.products, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'brand_id' })
  brand!: Brand | null;

  @OneToMany(() => ProductImage, (image) => image.product) images!: ProductImage[];
  @OneToMany(() => ProductAttributeValue, (value) => value.product)
  attributes!: ProductAttributeValue[];
  @OneToMany(() => PriceInquiry, (inquiry) => inquiry.product)
  priceInquiries!: PriceInquiry[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt!: Date;
}
