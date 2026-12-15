import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CategoryAttribute } from './CategoryAttribute';
import { ProductAttributeValue } from './ProductAttributeValue';

export type AttributeDataType = 'TEXT' | 'NUMBER' | 'BOOLEAN' | 'SELECT';

@Entity('attributes')
export class Attribute {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'varchar', length: 140 }) name!: string;
  @Column({ type: 'varchar', unique: true, length: 180 }) slug!: string;
  @Column({ type: 'text', nullable: true }) description!: string | null;
  @Column({ name: 'data_type', type: 'varchar', length: 20, default: 'TEXT' }) dataType!: AttributeDataType;
  @Column({ type: 'varchar', length: 40, nullable: true }) unit!: string | null;

  @OneToMany(() => CategoryAttribute, (item) => item.attribute) categories!: CategoryAttribute[];
  @OneToMany(() => ProductAttributeValue, (item) => item.attribute) values!: ProductAttributeValue[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt!: Date;
}
