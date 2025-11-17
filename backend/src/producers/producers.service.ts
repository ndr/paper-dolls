import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producer } from './entities/producer.entity';
import { CreateProducerDto } from './dto/create-producer.dto';
import { UpdateProducerDto } from './dto/update-producer.dto';

@Injectable()
export class ProducersService {
  constructor(
    @InjectRepository(Producer)
    private producersRepository: Repository<Producer>,
  ) {}

  async create(createProducerDto: CreateProducerDto): Promise<Producer> {
    const producer = this.producersRepository.create(createProducerDto);
    return this.producersRepository.save(producer);
  }

  async findAll(): Promise<Producer[]> {
    return this.producersRepository.find({
      relations: ['clothingItems'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Producer> {
    const producer = await this.producersRepository.findOne({
      where: { id },
      relations: ['clothingItems'],
    });

    if (!producer) {
      throw new NotFoundException(`Producer with ID ${id} not found`);
    }

    return producer;
  }

  async update(id: number, updateProducerDto: UpdateProducerDto): Promise<Producer> {
    const producer = await this.findOne(id);
    Object.assign(producer, updateProducerDto);
    return this.producersRepository.save(producer);
  }

  async remove(id: number): Promise<void> {
    const producer = await this.findOne(id);
    await this.producersRepository.remove(producer);
  }
}
