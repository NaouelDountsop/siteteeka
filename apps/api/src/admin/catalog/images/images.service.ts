import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../../../database/entities/Product';
import { ProductImage } from '../../../database/entities/ProductImage';
import { asBoolean, asNumber, asText, nullableText, requireText } from '../../admin-utils';
import type { CreateProductImageDto, UpdateProductImageDto } from './image.types';

@Injectable()
export class AdminImagesService {
  constructor(
    @InjectRepository(ProductImage)
    private readonly images: Repository<ProductImage>,
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  private async findProduct(id: string): Promise<Product> {
    const product = await this.products.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  private async findImage(id: string): Promise<ProductImage> {
    const image = await this.images.findOne({ where: { id }, relations: { product: true } });
    if (!image) throw new NotFoundException('Image introuvable');
    return image;
  }

  private async clearPrimary(productId: string, excludeId?: string): Promise<void> {
    const query = this.images
      .createQueryBuilder()
      .update(ProductImage)
      .set({ isPrimary: false })
      .where('product_id = :productId', { productId });
    if (excludeId) query.andWhere('id != :excludeId', { excludeId });
    await query.execute();
  }

  findAll(productId?: string) {
    const query = this.images
      .createQueryBuilder('image')
      .leftJoinAndSelect('image.product', 'product')
      .orderBy('image.position', 'ASC');

    if (productId) query.where('product.id = :productId', { productId });

    return query.getMany();
  }

  async create(dto: CreateProductImageDto) {
    const productId = asText(dto?.productId);
    const product = await this.findProduct(productId);
    const url = requireText(dto?.url, 'L’URL de l’image');
    const isPrimary = asBoolean(dto?.isPrimary, false);

    if (isPrimary) await this.clearPrimary(productId);

    const image = this.images.create({
      product,
      url,
      altText: nullableText(dto?.altText),
      isPrimary,
      position: asNumber(dto?.position, 0),
    });

    return this.images.save(image);
  }

  async update(id: string, dto: UpdateProductImageDto) {
    const image = await this.findImage(id);
    const next: Partial<ProductImage> = {};

    if (dto?.productId !== undefined) {
      next.product = await this.findProduct(asText(dto.productId));
    }
    if (dto?.url !== undefined) next.url = requireText(dto.url, 'L’URL de l’image');
    if (dto?.altText !== undefined) next.altText = nullableText(dto.altText);
    if (dto?.position !== undefined) next.position = asNumber(dto.position, image.position);

    if (dto?.isPrimary !== undefined) {
      next.isPrimary = asBoolean(dto.isPrimary, image.isPrimary);
      if (next.isPrimary) {
        const productId = next.product?.id ?? image.product.id;
        await this.clearPrimary(productId, id);
      }
    }

    if (!Object.keys(next).length) return image;

    Object.assign(image, next);
    return this.images.save(image);
  }

  async remove(id: string): Promise<void> {
    const image = await this.findImage(id);
    await this.images.remove(image);
  }
}
