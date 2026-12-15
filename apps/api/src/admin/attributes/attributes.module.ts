import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../admin-api-key.guard';
import { Attribute, Category, CategoryAttribute, Product, ProductAttributeValue } from '../../database/entities';
import { AttributesController } from './attributes.controller';
import { AttributesService } from './attributes.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Attribute,
      CategoryAttribute,
      ProductAttributeValue,
      Category,
      Product,
    ]),
  ],
  controllers: [AttributesController],
  providers: [AttributesService, AdminApiKeyGuard],
})
export class AttributesAdminModule {}
