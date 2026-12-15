import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type ImportStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

@Entity('import_batches')
export class ImportBatch {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'file_name', type: 'varchar', length: 255 }) fileName!: string;
  @Column({ type: 'varchar', length: 20, default: 'PENDING' }) status!: ImportStatus;
  @Column({ name: 'total_rows', type: 'int', default: 0 }) totalRows!: number;
  @Column({ name: 'success_rows', type: 'int', default: 0 }) successRows!: number;
  @Column({ name: 'error_rows', type: 'int', default: 0 }) errorRows!: number;
  @Column({ type: 'jsonb', nullable: true }) details!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt!: Date;
}
