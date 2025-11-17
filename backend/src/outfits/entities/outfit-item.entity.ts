import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Outfit } from './outfit.entity';
import { ClothingItem } from '../../clothing-items/entities/clothing-item.entity';

@Entity()
export class OutfitItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Outfit, outfit => outfit.items, { onDelete: 'CASCADE' })
  @JoinColumn()
  outfit: Outfit;

  @ManyToOne(() => ClothingItem, { eager: true })
  @JoinColumn()
  clothingItem: ClothingItem;

  @Column({ type: 'int', default: 0 })
  zIndex: number;
}
