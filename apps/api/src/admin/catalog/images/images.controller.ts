import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdminApiKeyGuard } from '../../admin-api-key.guard';
import { AdminImagesService } from './images.service';
import type { CreateProductImageDto, UpdateProductImageDto } from './image.types';

@UseGuards(AdminApiKeyGuard)
@Controller('admin/images')
export class AdminImagesController {
  constructor(private readonly service: AdminImagesService) {}

  @Get()
  findAll(@Query('productId') productId?: string) {
    return this.service.findAll(productId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: CreateProductImageDto) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateProductImageDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.service.remove(id);
  }
}
