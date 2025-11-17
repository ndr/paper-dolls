import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ClothingItem } from '../../clothing-items/entities/clothing-item.entity';

@Entity()
export class Producer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ nullable: true })
  website: string;

  @OneToMany(() => ClothingItem, clothingItem => clothingItem.producer)
  clothingItems: ClothingItem[];

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
