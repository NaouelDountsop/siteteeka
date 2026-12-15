import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../../admin-api-key.guard';
import { Brand } from '../../../database/entities/Brand';
import { AdminBrandsController } from './brands.controller';
import { AdminBrandsService } from './brands.service';

@Module({
  imports: [TypeOrmModule.forFeature([Brand])],
  controllers: [AdminBrandsController],
  providers: [AdminBrandsService, AdminApiKeyGuard],
})
export class AdminBrandsModule {}
