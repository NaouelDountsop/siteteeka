export type CreateProductImageDto = {
  productId: string;
  url: string;
  altText?: string | null;
  isPrimary?: boolean;
  position?: number;
};

export type UpdateProductImageDto = Partial<CreateProductImageDto>;
