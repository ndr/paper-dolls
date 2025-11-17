import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OutfitsService } from './outfits.service';
import { OutfitsController } from './outfits.controller';
import { Outfit } from './entities/outfit.entity';
import { OutfitItem } from './entities/outfit-item.entity';
import { ClothingItem } from '../clothing-items/entities/clothing-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Outfit, OutfitItem, ClothingItem])],
  controllers: [OutfitsController],
  providers: [OutfitsService],
  exports: [OutfitsService],
})
export class OutfitsModule {}
