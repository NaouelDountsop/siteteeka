import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminApiKeyGuard } from '../admin-api-key.guard';
import { PriceInquiry } from '../../database/entities/PriceInquiry';
import { AdminInquiriesController } from './inquiries.controller';
import { AdminInquiriesService } from './inquiries.service';

@Module({
  imports: [TypeOrmModule.forFeature([PriceInquiry])],
  controllers: [AdminInquiriesController],
  providers: [AdminInquiriesService, AdminApiKeyGuard],
})
export class AdminInquiriesModule {}
