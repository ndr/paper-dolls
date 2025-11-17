import axios from 'axios';
import type { Producer, ClothingItem, Outfit, CreateOutfitDto } from './types';

const API_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
});

export const producersApi = {
  getAll: async (): Promise<Producer[]> => {
    const response = await api.get('/producers');
    return response.data;
  },
};

export const clothingItemsApi = {
  getAll: async (category?: string, producerId?: number): Promise<ClothingItem[]> => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (producerId) params.append('producerId', producerId.toString());
    const response = await api.get(`/clothing-items?${params.toString()}`);
    return response.data;
  },
};

export const outfitsApi = {
  getAll: async (): Promise<Outfit[]> => {
    const response = await api.get('/outfits');
    return response.data;
  },
  create: async (outfit: CreateOutfitDto): Promise<Outfit> => {
    const response = await api.post('/outfits', outfit);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/outfits/${id}`);
  },
};
