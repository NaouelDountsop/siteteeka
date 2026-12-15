import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../../admin-api-key.guard';
import { Brand } from '../../../database/entities/Brand';
import { Category } from '../../../database/entities/Category';
import { Product } from '../../../database/entities/Product';
import { AdminProductsController } from './products.controller';
import { AdminProductsService } from './products.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Category, Brand])],
  controllers: [AdminProductsController],
  providers: [AdminProductsService, AdminApiKeyGuard],
})
export class AdminProductsModule {}
