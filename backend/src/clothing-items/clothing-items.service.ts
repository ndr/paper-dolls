import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClothingItem } from './entities/clothing-item.entity';
import { Producer } from '../producers/entities/producer.entity';
import { CreateClothingItemDto } from './dto/create-clothing-item.dto';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';

@Injectable()
export class ClothingItemsService {
  constructor(
    @InjectRepository(ClothingItem)
    private clothingItemsRepository: Repository<ClothingItem>,
    @InjectRepository(Producer)
    private producersRepository: Repository<Producer>,
  ) {}

  async create(createClothingItemDto: CreateClothingItemDto): Promise<ClothingItem> {
    const producer = await this.producersRepository.findOne({
      where: { id: createClothingItemDto.producerId },
    });

    if (!producer) {
      throw new NotFoundException(`Producer with ID ${createClothingItemDto.producerId} not found`);
    }

    const clothingItem = this.clothingItemsRepository.create({
      ...createClothingItemDto,
      producer,
    });

    return this.clothingItemsRepository.save(clothingItem);
  }

  async findAll(category?: string, producerId?: number): Promise<ClothingItem[]> {
    const queryBuilder = this.clothingItemsRepository.createQueryBuilder('item')
      .leftJoinAndSelect('item.producer', 'producer');

    if (category) {
      queryBuilder.andWhere('item.category = :category', { category });
    }

    if (producerId) {
      queryBuilder.andWhere('item.producerId = :producerId', { producerId });
    }

    return queryBuilder.orderBy('item.name', 'ASC').getMany();
  }

  async findOne(id: number): Promise<ClothingItem> {
    const clothingItem = await this.clothingItemsRepository.findOne({
      where: { id },
      relations: ['producer'],
    });

    if (!clothingItem) {
      throw new NotFoundException(`Clothing item with ID ${id} not found`);
    }

    return clothingItem;
  }

  async update(id: number, updateClothingItemDto: UpdateClothingItemDto): Promise<ClothingItem> {
    const clothingItem = await this.findOne(id);

    if (updateClothingItemDto.producerId) {
      const producer = await this.producersRepository.findOne({
        where: { id: updateClothingItemDto.producerId },
      });

      if (!producer) {
        throw new NotFoundException(`Producer with ID ${updateClothingItemDto.producerId} not found`);
      }

      clothingItem.producer = producer;
    }

    Object.assign(clothingItem, updateClothingItemDto);
    return this.clothingItemsRepository.save(clothingItem);
  }

  async remove(id: number): Promise<void> {
    const clothingItem = await this.findOne(id);
    await this.clothingItemsRepository.remove(clothingItem);
  }
}
