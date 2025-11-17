import { IsString, IsEnum, IsOptional, IsNumber, IsUrl } from 'class-validator';
import { ClothingCategory } from '../entities/clothing-item.entity';

export class CreateClothingItemDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(ClothingCategory)
  category: ClothingCategory;

  @IsUrl()
  imageUrl: string;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsString()
  size?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsNumber()
  producerId: number;
}
