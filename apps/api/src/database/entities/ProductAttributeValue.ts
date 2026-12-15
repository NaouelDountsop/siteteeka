import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Product } from './Product';
import { Attribute } from './Attribute';

@Entity('product_attribute_values')
@Unique('uq_product_attribute', ['product', 'attribute'])
@Index('idx_product_attribute_values_attribute_id', ['attribute'])
export class ProductAttributeValue {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @ManyToOne(() => Product, (product) => product.attributes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product!: Product;

  @ManyToOne(() => Attribute, (attribute) => attribute.values, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'attribute_id' })
  attribute!: Attribute;

  @Column({ type: 'text' }) value!: string;
}
