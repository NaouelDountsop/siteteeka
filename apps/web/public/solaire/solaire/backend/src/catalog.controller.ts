import { Controller, Get, Query } from '@nestjs/common';
import { categories, kits, products } from './data';

@Controller()
export class CatalogController {
  @Get('kits')
  getKits() { return kits; }

  @Get('categories')
  getCategories() { return categories; }

  @Get('products')
  getProducts(@Query('category') category?: string) {
    return category ? products.filter((p) => p.category === category) : products;
  }
}
