export type Kit = { id: string; name: string; power: string; panels: string; battery: string; inverter: string; supplies: string[] };
export type Product = {
  id: string;
  reference: string;
  name: string;
  category: string;
  description: string;
  unit: string;
  image: string | null;
};

const get = async <T,>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Chargement impossible');
  return res.json();
};

export const api = {
  kits: () => get<Kit[]>('/api/kits'),
  categories: () => get<string[]>('/api/categories'),
  products: (category?: string) =>
    get<Product[]>(`/api/products${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  quote: async (data: { name: string; phone: string; message?: string; kitId?: string }) => {
    const res = await fetch('/api/quotes', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message ?? 'Envoi impossible');
  },
  kit: (id: string) => get<Kit>(`/api/kits/${encodeURIComponent(id)}`),
  product: (id: string) => get<Product>(`/api/products/${encodeURIComponent(id)}`),
};

const ADMIN_KEY_STORAGE = 'teeka-admin-key';

export const readAdminKey = (): string | null => {
  try {
    return sessionStorage.getItem(ADMIN_KEY_STORAGE);
  } catch {
    return null;
  }
};

export const saveAdminKey = (key: string): void => {
  sessionStorage.setItem(ADMIN_KEY_STORAGE, key);
};

export const clearAdminKey = (): void => {
  sessionStorage.removeItem(ADMIN_KEY_STORAGE);
};

export type AdminCategoryRecord = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
  parent: { id: string; name: string } | null;
};

export type AdminBrandRecord = {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
};

export type AdminAttributeRecord = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  dataType: 'TEXT' | 'NUMBER' | 'BOOLEAN' | 'SELECT';
  unit: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminImageRecord = {
  id: string;
  url: string;
  altText: string | null;
  isPrimary: boolean;
  position: number;
  product: { id: string; name: string } | null;
};

export type AdminProductRecord = {
  id: string;
  reference: string;
  name: string;
  slug: string;
  description: string | null;
  unit: string;
  internalPrice: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  category: AdminCategoryRecord | null;
  brand: AdminBrandRecord | null;
  images: AdminImageRecord[];
  createdAt: string;
  updatedAt: string;
};

export type AdminInquiryRecord = {
  id: string;
  product: { id: string; name: string } | null;
  fullName: string;
  email: string | null;
  phone: string;
  message: string | null;
  status: 'NEW' | 'IN_PROGRESS' | 'ANSWERED' | 'CLOSED';
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CategoryInput = {
  name: string;
  slug?: string;
  description?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
  parentId?: string | null;
};

export type BrandInput = {
  name: string;
  slug?: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
};

export type AttributeInput = {
  name: string;
  slug?: string;
  description?: string | null;
  dataType?: string;
  unit?: string | null;
};

export type ProductInput = {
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

export type ImageInput = {
  productId: string;
  url: string;
  altText?: string | null;
  isPrimary?: boolean;
  position?: number;
};

export type InquiryInput = {
  status?: AdminInquiryRecord['status'];
  adminNote?: string | null;
};

type AdminRequestOptions = {
  key: string;
  method?: string;
  body?: unknown;
};

const adminRequest = async <T,>(path: string, options: AdminRequestOptions): Promise<T> => {
  const res = await fetch(`/api/admin${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': options.key,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  if (!res.ok) {
    let message = 'Erreur lors de la requête admin';
    try {
      const data = (await res.json()) as { message?: string };
      message = Array.isArray(data.message) ? data.message[0] : data.message ?? message;
    } catch {
      throw new Error(message);
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
};

export const adminApi = {
  check: (key: string) => adminRequest<AdminAttributeRecord[]>('/attributes', { key }),

  attributes: {
    list: (key: string) => adminRequest<AdminAttributeRecord[]>('/attributes', { key }),
    create: (key: string, body: AttributeInput) =>
      adminRequest<AdminAttributeRecord>('/attributes', { key, method: 'POST', body }),
    update: (key: string, id: string, body: Partial<AttributeInput>) =>
      adminRequest<AdminAttributeRecord>(`/attributes/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/attributes/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },

  categories: {
    list: (key: string) => adminRequest<AdminCategoryRecord[]>('/categories', { key }),
    create: (key: string, body: CategoryInput) =>
      adminRequest<AdminCategoryRecord>('/categories', { key, method: 'POST', body }),
    update: (key: string, id: string, body: Partial<CategoryInput>) =>
      adminRequest<AdminCategoryRecord>(`/categories/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/categories/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },

  brands: {
    list: (key: string) => adminRequest<AdminBrandRecord[]>('/brands', { key }),
    create: (key: string, body: BrandInput) =>
      adminRequest<AdminBrandRecord>('/brands', { key, method: 'POST', body }),
    update: (key: string, id: string, body: Partial<BrandInput>) =>
      adminRequest<AdminBrandRecord>(`/brands/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/brands/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },

  products: {
    list: (key: string) => adminRequest<AdminProductRecord[]>('/products', { key }),
    create: (key: string, body: ProductInput) =>
      adminRequest<AdminProductRecord>('/products', { key, method: 'POST', body }),
    update: (key: string, id: string, body: Partial<ProductInput>) =>
      adminRequest<AdminProductRecord>(`/products/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/products/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },

  images: {
    list: (key: string) => adminRequest<AdminImageRecord[]>('/images', { key }),
    create: (key: string, body: ImageInput) =>
      adminRequest<AdminImageRecord>('/images', { key, method: 'POST', body }),
    update: (key: string, id: string, body: Partial<ImageInput>) =>
      adminRequest<AdminImageRecord>(`/images/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/images/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },

  inquiries: {
    list: (key: string) => adminRequest<AdminInquiryRecord[]>('/inquiries', { key }),
    update: (key: string, id: string, body: InquiryInput) =>
      adminRequest<AdminInquiryRecord>(`/inquiries/${encodeURIComponent(id)}`, { key, method: 'PATCH', body }),
    remove: (key: string, id: string) =>
      adminRequest<void>(`/inquiries/${encodeURIComponent(id)}`, { key, method: 'DELETE' }),
  },
};
