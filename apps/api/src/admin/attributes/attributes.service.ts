import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attribute, type AttributeDataType } from '../../database/entities/Attribute';
import { Category } from '../../database/entities/Category';
import { CategoryAttribute } from '../../database/entities/CategoryAttribute';
import { Product } from '../../database/entities/Product';
import { ProductAttributeValue } from '../../database/entities/ProductAttributeValue';
import type {
  AttributeDataTypeInput,
  CreateAttributeDto,
  CreateCategoryAttributeDto,
  SetProductAttributeValueDto,
  UpdateAttributeDto,
} from './attribute.types';

@Injectable()
export class AttributesService {
  constructor(
    @InjectRepository(Attribute)
    private readonly attributes: Repository<Attribute>,
    @InjectRepository(CategoryAttribute)
    private readonly categoryAttributes: Repository<CategoryAttribute>,
    @InjectRepository(ProductAttributeValue)
    private readonly productAttributeValues: Repository<ProductAttributeValue>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  private asText(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
  }

  private nullableText(value: unknown): string | null {
    return this.asText(value) || null;
  }

  private slugify(value: string): string {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  private normalizeDataType(value?: AttributeDataTypeInput | null): AttributeDataType {
    const aliases: Record<string, AttributeDataType> = {
      TEXTE: 'TEXT',
      TEXT: 'TEXT',
      NOMBRE: 'NUMBER',
      NUMBER: 'NUMBER',
      BOOLEEN: 'BOOLEAN',
      BOOLEAN: 'BOOLEAN',
      LISTE: 'SELECT',
      SELECT: 'SELECT',
    };
    const key = typeof value === 'string' ? value.toUpperCase() : 'TEXT';
    return aliases[key] ?? 'TEXT';
  }

  private async ensureUniqueSlug(slug: string, excludeId?: string): Promise<void> {
    const query = this.attributes.createQueryBuilder('attribute').where('attribute.slug = :slug', { slug });
    if (excludeId) {
      query.andWhere('attribute.id != :excludeId', { excludeId });
    }
    if (await query.getOne()) {
      throw new ConflictException('Ce slug est déjà utilisé');
    }
  }

  private async ensureCategory(id: string): Promise<void> {
    const category = await this.categories.findOne({ where: { id } });
    if (!category) throw new NotFoundException('Catégorie introuvable');
  }

  private async ensureProduct(id: string): Promise<void> {
    const product = await this.products.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Produit introuvable');
  }

  async findAll() {
    return this.attributes.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string) {
    const attribute = await this.attributes.findOne({ where: { id } });
    if (!attribute) throw new NotFoundException('Attribut introuvable');
    return attribute;
  }

  async create(dto: CreateAttributeDto) {
    const name = this.asText(dto?.name);
    if (!name) throw new BadRequestException('Le nom de l’attribut est obligatoire');

    const slug = this.slugify(this.asText(dto?.slug) || name);
    if (!slug) throw new BadRequestException('Le slug de l’attribut est invalide');

    await this.ensureUniqueSlug(slug);

    const attribute = this.attributes.create({
      name,
      slug,
      description: this.nullableText(dto?.description),
      dataType: this.normalizeDataType(dto?.dataType),
      unit: this.nullableText(dto?.unit),
    });

    return this.attributes.save(attribute);
  }

  async update(id: string, dto: UpdateAttributeDto) {
    const attribute = await this.findOne(id);
    const next: Partial<Attribute> = {};

    if (dto?.name !== undefined) {
      const name = this.asText(dto.name);
      if (!name) throw new BadRequestException('Le nom de l’attribut est obligatoire');
      next.name = name;
    }

    if (dto?.slug !== undefined) {
      const slug = this.slugify(this.asText(dto.slug));
      if (!slug) throw new BadRequestException('Le slug de l’attribut est invalide');
      await this.ensureUniqueSlug(slug, id);
      next.slug = slug;
    }

    if (dto?.description !== undefined) next.description = this.nullableText(dto.description);
    if (dto?.dataType !== undefined) next.dataType = this.normalizeDataType(dto.dataType);
    if (dto?.unit !== undefined) next.unit = this.nullableText(dto.unit);

    if (!Object.keys(next).length) return attribute;

    Object.assign(attribute, next);
    return this.attributes.save(attribute);
  }

  async remove(id: string): Promise<void> {
    const attribute = await this.findOne(id);
    await this.attributes.remove(attribute);
  }

  async findCategoryAttributes(categoryId: string) {
    await this.ensureCategory(categoryId);
    return this.categoryAttributes.find({
      where: { category: { id: categoryId } },
      relations: { attribute: true },
      order: { position: 'ASC' },
    });
  }

  async addCategoryAttribute(categoryId: string, dto: CreateCategoryAttributeDto) {
    await this.ensureCategory(categoryId);
    const attribute = await this.findOne(this.asText(dto?.attributeId));

    const existing = await this.categoryAttributes.findOne({
      where: { category: { id: categoryId }, attribute: { id: attribute.id } },
    });
    if (existing) {
      throw new ConflictException('Cet attribut est déjà associé à cette catégorie');
    }

    const link = this.categoryAttributes.create({
      category: { id: categoryId } as Category,
      attribute,
      isRequired: dto?.isRequired === true,
      position: Number.isFinite(dto?.position) ? Number(dto.position) : 0,
    });

    return this.categoryAttributes.save(link);
  }

  async removeCategoryAttribute(categoryId: string, attributeId: string): Promise<void> {
    const link = await this.categoryAttributes.findOne({
      where: { category: { id: categoryId }, attribute: { id: attributeId } },
    });
    if (!link) throw new NotFoundException('Association introuvable');
    await this.categoryAttributes.remove(link);
  }

  async findProductAttributes(productId: string) {
    await this.ensureProduct(productId);
    return this.productAttributeValues.find({
      where: { product: { id: productId } },
      relations: { attribute: true },
      order: { id: 'ASC' },
    });
  }

  async setProductAttributeValue(
    productId: string,
    attributeId: string,
    dto: SetProductAttributeValueDto,
  ) {
    await this.ensureProduct(productId);
    const attribute = await this.findOne(attributeId);
    const value = this.asText(dto?.value);
    if (!value) throw new BadRequestException('La valeur de l’attribut est obligatoire');

    const existing = await this.productAttributeValues.findOne({
      where: { product: { id: productId }, attribute: { id: attribute.id } },
    });

    if (existing) {
      existing.value = value;
      return this.productAttributeValues.save(existing);
    }

    const created = this.productAttributeValues.create({
      product: { id: productId } as Product,
      attribute,
      value,
    });
    return this.productAttributeValues.save(created);
  }

  async removeProductAttributeValue(productId: string, attributeId: string): Promise<void> {
    const value = await this.productAttributeValues.findOne({
      where: { product: { id: productId }, attribute: { id: attributeId } },
    });
    if (!value) throw new NotFoundException('Valeur d’attribut introuvable');
    await this.productAttributeValues.remove(value);
  }
}
