import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../../../database/entities/Category';
import {
  asBoolean,
  asText,
  ensureUniqueSlug,
  nullableText,
  requireText,
  slugify,
} from '../../admin-utils';
import type { CreateCategoryDto, UpdateCategoryDto } from './category.types';

@Injectable()
export class AdminCategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
  ) {}

  private async findCategory(id: string): Promise<Category> {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) throw new NotFoundException('Catégorie introuvable');
    return category;
  }

  findAll() {
    return this.categories.find({
      relations: { parent: true },
      order: { name: 'ASC' },
    });
  }

  async create(dto: CreateCategoryDto) {
    const name = requireText(dto?.name, 'Le nom de la catégorie');
    const slug = slugify(asText(dto?.slug) || name);
    if (!slug) throw new BadRequestException('Le slug de la catégorie est invalide');
    await ensureUniqueSlug(this.categories, slug);

    const parentId = asText(dto?.parentId);
    const parent = parentId ? await this.findCategory(parentId) : null;

    const category = this.categories.create({
      name,
      slug,
      description: nullableText(dto?.description),
      imageUrl: nullableText(dto?.imageUrl),
      isActive: asBoolean(dto?.isActive, true),
      parent,
    });

    return this.categories.save(category);
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const category = await this.findCategory(id);
    const next: Partial<Category> = {};

    if (dto?.name !== undefined) next.name = requireText(dto.name, 'Le nom de la catégorie');

    if (dto?.slug !== undefined) {
      const slug = slugify(asText(dto.slug));
      if (!slug) throw new BadRequestException('Le slug de la catégorie est invalide');
      await ensureUniqueSlug(this.categories, slug, id);
      next.slug = slug;
    }

    if (dto?.description !== undefined) next.description = nullableText(dto.description);
    if (dto?.imageUrl !== undefined) next.imageUrl = nullableText(dto.imageUrl);
    if (dto?.isActive !== undefined) next.isActive = asBoolean(dto.isActive, category.isActive);

    if (dto?.parentId !== undefined) {
      const parentId = asText(dto.parentId);
      if (parentId === id) throw new BadRequestException('Une catégorie ne peut pas être sa propre parente');
      next.parent = parentId ? await this.findCategory(parentId) : null;
    }

    if (!Object.keys(next).length) return category;

    Object.assign(category, next);
    return this.categories.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findCategory(id);
    await this.categories.remove(category);
  }
}
