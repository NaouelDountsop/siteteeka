import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../../admin-api-key.guard';
import { Category } from '../../../database/entities/Category';
import { AdminCategoriesController } from './categories.controller';
import { AdminCategoriesService } from './categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers: [AdminCategoriesController],
  providers: [AdminCategoriesService, AdminApiKeyGuard],
})
export class AdminCategoriesModule {}
