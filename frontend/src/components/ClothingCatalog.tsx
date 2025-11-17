'use client'

import { useDrag } from 'react-dnd'
import Image from 'next/image'
import type { ClothingItem, Producer, ClothingCategory } from '@/lib/types'

interface ClothingCatalogProps {
  clothingItems: ClothingItem[]
  producers: Producer[]
  selectedCategory: string
  selectedProducer?: number
  onCategoryChange: (category: string) => void
  onProducerChange: (producerId?: number) => void
  onDressItem: (item: ClothingItem) => void
}

const categories = [
  { value: '', label: 'All Categories' },
  { value: 'top', label: 'Tops' },
  { value: 'bottom', label: 'Bottoms' },
  { value: 'dress', label: 'Dresses' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessory', label: 'Accessories' },
  { value: 'hat', label: 'Hats' },
]

function DraggableClothingItem({ item, onDressItem }: { item: ClothingItem; onDressItem: (item: ClothingItem) => void }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'clothing-item',
    item: item,
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult()
      if (item && dropResult) {
        onDressItem(item)
      }
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-move ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      onClick={() => onDressItem(item)}
    >
      <div className="relative aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1 truncate" title={item.name}>
          {item.name}
        </h3>
        <p className="text-xs text-gray-500 mb-1">{item.producer.name}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {item.category}
          </span>
          {item.price && (
            <span className="text-sm font-semibold text-green-600">
              ${item.price}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ClothingCatalog({
  clothingItems,
  producers,
  selectedCategory,
  selectedProducer,
  onCategoryChange,
  onProducerChange,
  onDressItem,
}: ClothingCatalogProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Clothing Catalog</h2>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Producer/Brand
          </label>
          <select
            value={selectedProducer || ''}
            onChange={(e) => onProducerChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Producers</option>
            {producers.map((producer) => (
              <option key={producer.id} value={producer.id}>
                {producer.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-600">
        <p>💡 Tip: Drag items to the paper doll or click to add them</p>
      </div>

      {clothingItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No clothing items found</p>
          <p className="text-sm mt-2">Try changing the filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {clothingItems.map((item) => (
            <DraggableClothingItem
              key={item.id}
              item={item}
              onDressItem={onDressItem}
            />
          ))}
        </div>
      )}
    </div>
  )
}
