import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from '../../../database/entities/Brand';
import { Category } from '../../../database/entities/Category';
import { Product } from '../../../database/entities/Product';
import {
  asBoolean,
  asNullableNumber,
  asText,
  ensureUniqueSlug,
  nullableText,
  requireText,
  slugify,
} from '../../admin-utils';
import type { CreateProductDto, UpdateProductDto } from './product.types';

@Injectable()
export class AdminProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(Brand)
    private readonly brands: Repository<Brand>,
  ) {}

  private query() {
    return this.products
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.brand', 'brand')
      .leftJoinAndSelect('product.images', 'images')
      .addSelect('product.internalPrice');
  }

  private async findProduct(id: string): Promise<Product> {
    const product = await this.query().where('product.id = :id', { id }).getOne();
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  private async findCategory(id: string): Promise<Category> {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) throw new NotFoundException('Catégorie introuvable');
    return category;
  }

  private async findBrand(id: string): Promise<Brand> {
    const brand = await this.brands.findOne({ where: { id } });
    if (!brand) throw new NotFoundException('Marque introuvable');
    return brand;
  }

  private toInternalPrice(value: unknown): string | null {
    const numeric = asNullableNumber(value);
    if (numeric === null) return null;
    if (numeric < 0) throw new BadRequestException('Le prix interne ne peut pas être négatif');
    return numeric.toFixed(2);
  }

  findAll() {
    return this.query().orderBy('product.name', 'ASC').getMany();
  }

  async findOne(id: string) {
    return this.findProduct(id);
  }

  async create(dto: CreateProductDto) {
    const name = requireText(dto?.name, 'Le nom du produit');
    const reference = requireText(dto?.reference, 'La référence du produit');
    const slug = slugify(asText(dto?.slug) || name);
    if (!slug) throw new BadRequestException('Le slug du produit est invalide');

    await ensureUniqueSlug(this.products, slug);
    const category = await this.findCategory(asText(dto?.categoryId));
    const brandId = asText(dto?.brandId);
    const brand = brandId ? await this.findBrand(brandId) : null;

    const product = this.products.create({
      reference,
      name,
      slug,
      description: nullableText(dto?.description),
      unit: asText(dto?.unit) || 'UNITE',
      internalPrice: this.toInternalPrice(dto?.internalPrice),
      isPublished: asBoolean(dto?.isPublished, false),
      isFeatured: asBoolean(dto?.isFeatured, false),
      category,
      brand,
    });

    const saved = await this.products.save(product);
    return this.findProduct(saved.id);
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findProduct(id);
    const next: Partial<Product> = {};

    if (dto?.name !== undefined) next.name = requireText(dto.name, 'Le nom du produit');
    if (dto?.reference !== undefined) next.reference = requireText(dto.reference, 'La référence du produit');

    if (dto?.slug !== undefined) {
      const slug = slugify(asText(dto.slug));
      if (!slug) throw new BadRequestException('Le slug du produit est invalide');
      await ensureUniqueSlug(this.products, slug, id);
      next.slug = slug;
    }

    if (dto?.description !== undefined) next.description = nullableText(dto.description);
    if (dto?.unit !== undefined) next.unit = asText(dto.unit) || 'UNITE';
    if (dto?.internalPrice !== undefined) next.internalPrice = this.toInternalPrice(dto.internalPrice);
    if (dto?.isPublished !== undefined) next.isPublished = asBoolean(dto.isPublished, product.isPublished);
    if (dto?.isFeatured !== undefined) next.isFeatured = asBoolean(dto.isFeatured, product.isFeatured);

    if (dto?.categoryId !== undefined) next.category = await this.findCategory(asText(dto.categoryId));

    if (dto?.brandId !== undefined) {
      const brandId = asText(dto.brandId);
      next.brand = brandId ? await this.findBrand(brandId) : null;
    }

    if (!Object.keys(next).length) return product;

    Object.assign(product, next);
    const saved = await this.products.save(product);
    return this.findProduct(saved.id);
  }

  async remove(id: string): Promise<void> {
    const product = await this.findProduct(id);
    await this.products.remove(product);
  }
}
