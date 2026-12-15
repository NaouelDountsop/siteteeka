import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../database/entities/Product';
import { Category } from '../database/entities/Category';
import { kits, products as demoProducts, type Product as DemoProduct } from './data';

type PublicProduct = {
  id: string;
  reference: string;
  name: string;
  category: string;
  description: string;
  unit: string;
  image: string | null;
};

@Injectable()
export class CatalogService {
  private readonly log = new Logger('Catalog');

  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
  ) {}

  getKits() {
    return kits;
  }

  async getCategories(): Promise<string[]> {
    try {
      const rows = await this.categories.find({
        where: { isActive: true },
        order: { name: 'ASC' },
        select: { name: true },
      });
      if (rows.length) return rows.map((row) => row.name);
    } catch {
      this.log.warn('Base indisponible, catégories de démonstration utilisées');
    }
    return [...new Set(demoProducts.map((product) => product.category))];
  }

  async getProducts(category?: string): Promise<PublicProduct[]> {
    let rows: Product[] = [];
    try {
      const qb = this.products
        .createQueryBuilder('product')
        .leftJoinAndSelect('product.category', 'category')
        .leftJoinAndSelect('product.images', 'images')
        .where('product.isPublished = :published', { published: true });

      if (category) {
        qb.andWhere('(category.slug = :category OR category.name = :category)', { category });
      }

      qb.orderBy('product.name', 'ASC');
      rows = await qb.getMany();
    } catch {
      this.log.warn('Base indisponible, catalogue de démonstration utilisé');
    }

    if (rows.length) {
      return rows.map((row) => {
        const primaryImage = row.images
          ?.slice()
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          .find((image) => image.isPrimary) ?? row.images?.[0];

        return {
          id: row.id,
          reference: row.reference,
          name: row.name,
          category: row.category?.name ?? '',
          description: row.description ?? '',
          unit: row.unit ?? '',
          image: primaryImage?.url ?? null,
        };
      });
    }

    return demoProducts
      .filter((product) => !category || product.category === category)
      .map((product: DemoProduct) => ({
        id: product.id,
        reference: product.id,
        name: product.name,
        category: product.category,
        description: product.description,
        unit: 'UNITE',
        image: null,
      }));
  }

  async getProduct(id: string): Promise<PublicProduct> {
    try {
      const row = await this.products
        .createQueryBuilder('product')
        .leftJoinAndSelect('product.category', 'category')
        .leftJoinAndSelect('product.images', 'images')
        .where('product.id = :id', { id })
        .andWhere('product.isPublished = :published', { published: true })
        .getOne();

      if (row) {
        const primaryImage = row.images
          ?.slice()
          .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
          .find((image) => image.isPrimary) ?? row.images?.[0];

        return {
          id: row.id,
          reference: row.reference,
          name: row.name,
          category: row.category?.name ?? '',
          description: row.description ?? '',
          unit: row.unit ?? '',
          image: primaryImage?.url ?? null,
        };
      }
    } catch {
      this.log.warn('Base indisponible, produit introuvable');
    }

    throw new NotFoundException('Produit introuvable');
  }

  getKit(id: string) {
    const kit = kits.find((item) => item.id === id);
    if (!kit) throw new NotFoundException('Kit introuvable');
    return kit;
  }
}
