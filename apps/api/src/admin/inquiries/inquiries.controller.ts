import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { AdminApiKeyGuard } from '../admin-api-key.guard';
import { AdminInquiriesService } from './inquiries.service';
import type { UpdateInquiryDto } from './inquiry.types';

@UseGuards(AdminApiKeyGuard)
@Controller('admin/inquiries')
export class AdminInquiriesController {
  constructor(private readonly service: AdminInquiriesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateInquiryDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.service.remove(id);
  }
}
