export type CreateBrandDto = {
  name: string;
  slug?: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
};

export type UpdateBrandDto = Partial<CreateBrandDto>;
