import { BadRequestException, ConflictException } from '@nestjs/common';
import type { Repository } from 'typeorm';

export function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function nullableText(value: unknown): string | null {
  return asText(value) || null;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function asBoolean(value: unknown, fallback = false): boolean {
  if (value === undefined || value === null) return fallback;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;
  return ['true', 'on', '1', 'yes'].includes(String(value).toLowerCase());
}

export function asNumber(value: unknown, fallback = 0): number {
  const numeric = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

export function asNullableNumber(value: unknown): number | null {
  if (value === undefined || value === null || value === '') return null;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

export async function ensureUniqueSlug<T extends { id: string; slug: string }>(
  repository: Repository<T>,
  slug: string,
  excludeId?: string,
): Promise<void> {
  const query = repository
    .createQueryBuilder('entity')
    .where('entity.slug = :slug', { slug });

  if (excludeId) {
    query.andWhere('entity.id != :excludeId', { excludeId });
  }

  if (await query.getOne()) {
    throw new ConflictException('Ce slug est déjà utilisé');
  }
}

export function requireText(value: unknown, field: string): string {
  const text = asText(value);
  if (!text) throw new BadRequestException(`${field} est obligatoire`);
  return text;
}
