import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from '../../../database/entities/Brand';
import { asText, nullableText, requireText, slugify } from '../../admin-utils';
import type { CreateBrandDto, UpdateBrandDto } from './brand.types';

@Injectable()
export class AdminBrandsService {
  constructor(
    @InjectRepository(Brand)
    private readonly brands: Repository<Brand>,
  ) {}

  private async findBrand(id: string): Promise<Brand> {
    const brand = await this.brands.findOne({ where: { id } });
    if (!brand) throw new NotFoundException('Marque introuvable');
    return brand;
  }

  private async ensureUnique(field: 'name' | 'slug', value: string, excludeId?: string): Promise<void> {
    const query = this.brands
      .createQueryBuilder('brand')
      .where(`brand.${field} = :value`, { value });
    if (excludeId) query.andWhere('brand.id != :excludeId', { excludeId });
    if (await query.getOne()) {
      throw new ConflictException(field === 'name' ? 'Ce nom est déjà utilisé' : 'Ce slug est déjà utilisé');
    }
  }

  findAll() {
    return this.brands.find({ order: { name: 'ASC' } });
  }

  async create(dto: CreateBrandDto) {
    const name = requireText(dto?.name, 'Le nom de la marque');
    const slug = slugify(asText(dto?.slug) || name);
    if (!slug) throw new BadRequestException('Le slug de la marque est invalide');

    await this.ensureUnique('name', name);
    await this.ensureUnique('slug', slug);

    const brand = this.brands.create({
      name,
      slug,
      logoUrl: nullableText(dto?.logoUrl),
      websiteUrl: nullableText(dto?.websiteUrl),
    });

    return this.brands.save(brand);
  }

  async update(id: string, dto: UpdateBrandDto) {
    const brand = await this.findBrand(id);
    const next: Partial<Brand> = {};

    if (dto?.name !== undefined) {
      const name = requireText(dto.name, 'Le nom de la marque');
      await this.ensureUnique('name', name, id);
      next.name = name;
    }

    if (dto?.slug !== undefined) {
      const slug = slugify(asText(dto.slug));
      if (!slug) throw new BadRequestException('Le slug de la marque est invalide');
      await this.ensureUnique('slug', slug, id);
      next.slug = slug;
    }

    if (dto?.logoUrl !== undefined) next.logoUrl = nullableText(dto.logoUrl);
    if (dto?.websiteUrl !== undefined) next.websiteUrl = nullableText(dto.websiteUrl);

    if (!Object.keys(next).length) return brand;

    Object.assign(brand, next);
    return this.brands.save(brand);
  }

  async remove(id: string): Promise<void> {
    const brand = await this.findBrand(id);
    await this.brands.remove(brand);
  }
}
