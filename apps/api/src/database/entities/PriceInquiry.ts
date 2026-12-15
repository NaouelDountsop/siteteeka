import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Product } from './Product';

export type PriceInquiryStatus = 'NEW' | 'IN_PROGRESS' | 'ANSWERED' | 'CLOSED';

@Entity('price_inquiries')
@Index('idx_price_inquiries_product_id', ['product'])
@Index('idx_price_inquiries_status', ['status'])
export class PriceInquiry {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @ManyToOne(() => Product, (product) => product.priceInquiries, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'product_id' })
  product!: Product;

  @Column({ name: 'full_name', type: 'varchar', length: 160 }) fullName!: string;
  @Column({ type: 'varchar', length: 255, nullable: true }) email!: string | null;
  @Column({ type: 'varchar', length: 40 }) phone!: string;
  @Column({ type: 'text', nullable: true }) message!: string | null;
  @Column({ type: 'varchar', length: 20, default: 'NEW' }) status!: PriceInquiryStatus;
  @Column({ name: 'admin_note', type: 'text', nullable: true }) adminNote!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt!: Date;
}
