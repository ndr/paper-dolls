import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProducersModule } from './producers/producers.module';
import { ClothingItemsModule } from './clothing-items/clothing-items.module';
import { OutfitsModule } from './outfits/outfits.module';
import { Producer } from './producers/entities/producer.entity';
import { ClothingItem } from './clothing-items/entities/clothing-item.entity';
import { Outfit } from './outfits/entities/outfit.entity';
import { OutfitItem } from './outfits/entities/outfit-item.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'wardrobe.db',
      entities: [Producer, ClothingItem, Outfit, OutfitItem],
      synchronize: true,
      logging: true,
    }),
    ProducersModule,
    ClothingItemsModule,
    OutfitsModule,
  ],
})
export class AppModule {}
