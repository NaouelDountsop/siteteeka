export type Kit = { id: string; name: string; power: string; panels: string; battery: string; inverter: string };
export type Product = { id: string; name: string; category: string; description: string };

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
};
