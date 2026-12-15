import { Module } from '@nestjs/common';
import { CatalogController } from './catalog.controller';
import { QuotesController } from './quotes.controller';

@Module({ controllers: [CatalogController, QuotesController] })
export class AppModule {}
