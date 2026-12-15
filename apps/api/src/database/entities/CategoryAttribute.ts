import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Category } from './Category';
import { Attribute } from './Attribute';

@Entity('category_attributes')
@Unique('uq_category_attribute', ['category', 'attribute'])
export class CategoryAttribute {
  @PrimaryGeneratedColumn('uuid') id!: string;

  @ManyToOne(() => Category, (category) => category.attributes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'category_id' })
  category!: Category;

  @ManyToOne(() => Attribute, (attribute) => attribute.categories, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'attribute_id' })
  attribute!: Attribute;

  @Column({ name: 'is_required', type: 'boolean', default: false }) isRequired!: boolean;
  @Column({ type: 'int', default: 0 }) position!: number;
}
