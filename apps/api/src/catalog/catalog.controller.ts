import { Controller, Get, Param, Query, NotFoundException } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller()
export class CatalogController {
  constructor(private readonly catalog: CatalogService) {}

  @Get('kits')
  getKits() { return this.catalog.getKits(); }

  @Get('categories')
  getCategories() { return this.catalog.getCategories(); }

  @Get('products')
  getProducts(@Query('category') category?: string) { return this.catalog.getProducts(category); }

  @Get('kits/:id')
  getKit(@Param('id') id: string) {
    const kit = this.catalog.getKit(id);
    if (!kit) throw new NotFoundException('Kit introuvable');
    return kit;
  }

  @Get('products/:id')
  getProduct(@Param('id') id: string) { return this.catalog.getProduct(id); }
}
