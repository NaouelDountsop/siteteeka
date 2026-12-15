import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogModule } from './catalog/catalog.module';
import { QuotesModule } from './quotes/quotes.module';
import { AttributesAdminModule } from './admin/attributes/attributes.module';
import { AdminCategoriesModule } from './admin/catalog/categories/categories.module';
import { AdminBrandsModule } from './admin/catalog/brands/brands.module';
import { AdminProductsModule } from './admin/catalog/products/products.module';
import { AdminImagesModule } from './admin/catalog/images/images.module';
import { AdminInquiriesModule } from './admin/inquiries/inquiries.module';
import { entities } from './database/entities';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/api/.env', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.getOrThrow<string>('DATABASE_URL'),
        entities,
        autoLoadEntities: true,
        synchronize: false,
        ssl: { rejectUnauthorized: false },
      }),
    }),
    CatalogModule,
    QuotesModule,
    AttributesAdminModule,
    AdminCategoriesModule,
    AdminBrandsModule,
    AdminProductsModule,
    AdminImagesModule,
    AdminInquiriesModule,
  ],
})
export class AppModule {}
