import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotesController } from './quotes.controller';
import { QuotesService } from './quotes.service';
import { PriceInquiry, Product } from '../database/entities';

@Module({
  imports: [TypeOrmModule.forFeature([PriceInquiry, Product])],
  controllers: [QuotesController],
  providers: [QuotesService],
})
export class QuotesModule {}
