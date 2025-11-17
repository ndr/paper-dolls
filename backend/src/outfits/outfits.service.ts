import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Outfit } from './entities/outfit.entity';
import { OutfitItem } from './entities/outfit-item.entity';
import { ClothingItem } from '../clothing-items/entities/clothing-item.entity';
import { CreateOutfitDto } from './dto/create-outfit.dto';
import { UpdateOutfitDto } from './dto/update-outfit.dto';

@Injectable()
export class OutfitsService {
  constructor(
    @InjectRepository(Outfit)
    private outfitsRepository: Repository<Outfit>,
    @InjectRepository(OutfitItem)
    private outfitItemsRepository: Repository<OutfitItem>,
    @InjectRepository(ClothingItem)
    private clothingItemsRepository: Repository<ClothingItem>,
  ) {}

  async create(createOutfitDto: CreateOutfitDto): Promise<Outfit> {
    const outfit = this.outfitsRepository.create({
      name: createOutfitDto.name,
      description: createOutfitDto.description,
    });

    const savedOutfit = await this.outfitsRepository.save(outfit);

    const outfitItems = await Promise.all(
      createOutfitDto.items.map(async (itemDto) => {
        const clothingItem = await this.clothingItemsRepository.findOne({
          where: { id: itemDto.clothingItemId },
        });

        if (!clothingItem) {
          throw new NotFoundException(`Clothing item with ID ${itemDto.clothingItemId} not found`);
        }

        const outfitItem = this.outfitItemsRepository.create({
          outfit: savedOutfit,
          clothingItem,
          zIndex: itemDto.zIndex,
        });

        return this.outfitItemsRepository.save(outfitItem);
      }),
    );

    savedOutfit.items = outfitItems;
    return savedOutfit;
  }

  async findAll(): Promise<Outfit[]> {
    return this.outfitsRepository.find({
      relations: ['items', 'items.clothingItem', 'items.clothingItem.producer'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Outfit> {
    const outfit = await this.outfitsRepository.findOne({
      where: { id },
      relations: ['items', 'items.clothingItem', 'items.clothingItem.producer'],
    });

    if (!outfit) {
      throw new NotFoundException(`Outfit with ID ${id} not found`);
    }

    return outfit;
  }

  async update(id: number, updateOutfitDto: UpdateOutfitDto): Promise<Outfit> {
    const outfit = await this.findOne(id);

    if (updateOutfitDto.name) outfit.name = updateOutfitDto.name;
    if (updateOutfitDto.description !== undefined) outfit.description = updateOutfitDto.description;

    if (updateOutfitDto.items) {
      await this.outfitItemsRepository.delete({ outfit: { id } });

      const outfitItems = await Promise.all(
        updateOutfitDto.items.map(async (itemDto) => {
          const clothingItem = await this.clothingItemsRepository.findOne({
            where: { id: itemDto.clothingItemId },
          });

          if (!clothingItem) {
            throw new NotFoundException(`Clothing item with ID ${itemDto.clothingItemId} not found`);
          }

          const outfitItem = this.outfitItemsRepository.create({
            outfit,
            clothingItem,
            zIndex: itemDto.zIndex,
          });

          return this.outfitItemsRepository.save(outfitItem);
        }),
      );

      outfit.items = outfitItems;
    }

    return this.outfitsRepository.save(outfit);
  }

  async remove(id: number): Promise<void> {
    const outfit = await this.findOne(id);
    await this.outfitsRepository.remove(outfit);
  }
}
