import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../../admin-api-key.guard';
import { Product } from '../../../database/entities/Product';
import { ProductImage } from '../../../database/entities/ProductImage';
import { AdminImagesController } from './images.controller';
import { AdminImagesService } from './images.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProductImage, Product])],
  controllers: [AdminImagesController],
  providers: [AdminImagesService, AdminApiKeyGuard],
})
export class AdminImagesModule {}
