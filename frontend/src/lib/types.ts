export enum ClothingCategory {
  TOP = 'top',
  BOTTOM = 'bottom',
  DRESS = 'dress',
  OUTERWEAR = 'outerwear',
  SHOES = 'shoes',
  ACCESSORY = 'accessory',
  HAT = 'hat',
}

export interface Producer {
  id: number;
  name: string;
  description?: string;
  logoUrl?: string;
  website?: string;
  clothingItems?: ClothingItem[];
  createdAt: Date;
}

export interface ClothingItem {
  id: number;
  name: string;
  description?: string;
  category: ClothingCategory;
  imageUrl: string;
  color?: string;
  size?: string;
  price?: number;
  producer: Producer;
  createdAt: Date;
}

export interface OutfitItemDto {
  clothingItemId: number;
  zIndex: number;
}

export interface CreateOutfitDto {
  name: string;
  description?: string;
  items: OutfitItemDto[];
}

export interface OutfitItem {
  id: number;
  clothingItem: ClothingItem;
  zIndex: number;
}

export interface Outfit {
  id: number;
  name: string;
  description?: string;
  items: OutfitItem[];
  createdAt: Date;
}

export interface DressedItem {
  item: ClothingItem;
  zIndex: number;
}
