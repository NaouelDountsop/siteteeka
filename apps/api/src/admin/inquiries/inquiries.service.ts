import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  PriceInquiry,
  type PriceInquiryStatus,
} from '../../database/entities/PriceInquiry';
import { nullableText } from '../admin-utils';
import type { UpdateInquiryDto } from './inquiry.types';

const statuses: PriceInquiryStatus[] = ['NEW', 'IN_PROGRESS', 'ANSWERED', 'CLOSED'];

@Injectable()
export class AdminInquiriesService {
  constructor(
    @InjectRepository(PriceInquiry)
    private readonly inquiries: Repository<PriceInquiry>,
  ) {}

  private async findInquiry(id: string): Promise<PriceInquiry> {
    const inquiry = await this.inquiries.findOne({
      where: { id },
      relations: { product: true },
    });
    if (!inquiry) throw new NotFoundException('Demande introuvable');
    return inquiry;
  }

  findAll() {
    return this.inquiries.find({
      relations: { product: true },
      order: { createdAt: 'DESC' },
    });
  }

  findOne(id: string) {
    return this.findInquiry(id);
  }

  async update(id: string, dto: UpdateInquiryDto) {
    const inquiry = await this.findInquiry(id);
    const next: Partial<PriceInquiry> = {};

    if (dto?.status !== undefined) {
      if (!statuses.includes(dto.status)) {
        throw new BadRequestException('Statut de demande invalide');
      }
      next.status = dto.status;
    }

    if (dto?.adminNote !== undefined) next.adminNote = nullableText(dto.adminNote);

    if (!Object.keys(next).length) return inquiry;

    Object.assign(inquiry, next);
    return this.inquiries.save(inquiry);
  }

  async remove(id: string): Promise<void> {
    const inquiry = await this.findInquiry(id);
    await this.inquiries.remove(inquiry);
  }
}
