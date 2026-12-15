import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PriceInquiry } from '../database/entities/PriceInquiry';
import { Product } from '../database/entities/Product';
import { type Quote } from './quote.types';

@Injectable()
export class QuotesService {
  private readonly log = new Logger('Quotes');

  constructor(
    @InjectRepository(PriceInquiry)
    private readonly inquiries: Repository<PriceInquiry>,
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  async create(body: Quote) {
    const fullName = body?.name?.trim();
    const phone = body?.phone?.trim();
    if (!fullName || !/^\+?[0-9 ]{8,16}$/.test(phone ?? '')) {
      throw new BadRequestException('Indiquez votre nom et un numéro de téléphone valide.');
    }

    const product = await this.products
      .createQueryBuilder('product')
      .where('product.isPublished = :published', { published: true })
      .orderBy('product.isFeatured', 'DESC')
      .getOne();

    if (!product) {
      throw new BadRequestException('Aucun produit disponible pour une demande de prix.');
    }

    const inquiry = this.inquiries.create({
      product,
      fullName,
      phone,
      message: body.message ?? null,
    });
    await this.inquiries.save(inquiry);
    this.log.log(`Nouvelle demande de prix enregistrée : ${inquiry.id}`);
    return { ok: true, id: inquiry.id };
  }
}
