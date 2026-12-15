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
  Put,
  UseGuards,
} from '@nestjs/common';
import { AdminApiKeyGuard } from '../admin-api-key.guard';
import { AttributesService } from './attributes.service';
import type {
  CreateAttributeDto,
  CreateCategoryAttributeDto,
  SetProductAttributeValueDto,
  UpdateAttributeDto,
} from './attribute.types';

@UseGuards(AdminApiKeyGuard)
@Controller('admin')
export class AttributesController {
  constructor(private readonly attributes: AttributesService) {}

  @Get('attributes')
  findAll() {
    return this.attributes.findAll();
  }

  @Get('attributes/:id')
  findOne(@Param('id') id: string) {
    return this.attributes.findOne(id);
  }

  @Post('attributes')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: CreateAttributeDto) {
    return this.attributes.create(body);
  }

  @Patch('attributes/:id')
  update(@Param('id') id: string, @Body() body: UpdateAttributeDto) {
    return this.attributes.update(id, body);
  }

  @Delete('attributes/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.attributes.remove(id);
  }

  @Get('categories/:categoryId/attributes')
  findCategoryAttributes(@Param('categoryId') categoryId: string) {
    return this.attributes.findCategoryAttributes(categoryId);
  }

  @Post('categories/:categoryId/attributes')
  @HttpCode(HttpStatus.CREATED)
  addCategoryAttribute(
    @Param('categoryId') categoryId: string,
    @Body() body: CreateCategoryAttributeDto,
  ) {
    return this.attributes.addCategoryAttribute(categoryId, body);
  }

  @Delete('categories/:categoryId/attributes/:attributeId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeCategoryAttribute(
    @Param('categoryId') categoryId: string,
    @Param('attributeId') attributeId: string,
  ) {
    await this.attributes.removeCategoryAttribute(categoryId, attributeId);
  }

  @Get('products/:productId/attributes')
  findProductAttributes(@Param('productId') productId: string) {
    return this.attributes.findProductAttributes(productId);
  }

  @Put('products/:productId/attributes/:attributeId')
  setProductAttributeValue(
    @Param('productId') productId: string,
    @Param('attributeId') attributeId: string,
    @Body() body: SetProductAttributeValueDto,
  ) {
    return this.attributes.setProductAttributeValue(productId, attributeId, body);
  }

  @Delete('products/:productId/attributes/:attributeId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeProductAttributeValue(
    @Param('productId') productId: string,
    @Param('attributeId') attributeId: string,
  ) {
    await this.attributes.removeProductAttributeValue(productId, attributeId);
  }
}
