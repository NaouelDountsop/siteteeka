export type CreateProductDto = {
  reference: string;
  name: string;
  slug?: string;
  description?: string | null;
  unit?: string;
  internalPrice?: number | string | null;
  isPublished?: boolean;
  isFeatured?: boolean;
  categoryId: string;
  brandId?: string | null;
};

export type UpdateProductDto = Partial<CreateProductDto>;
