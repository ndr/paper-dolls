import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { OutfitItem } from './outfit-item.entity';

@Entity()
export class Outfit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => OutfitItem, outfitItem => outfitItem.outfit, { eager: true, cascade: true })
  items: OutfitItem[];

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
