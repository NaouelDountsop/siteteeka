export type CreateCategoryDto = {
  name: string;
  slug?: string;
  description?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
  parentId?: string | null;
};

export type UpdateCategoryDto = Partial<CreateCategoryDto>;
