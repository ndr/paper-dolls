'use client'

import { useState, useEffect } from 'react'
import PaperDoll from './PaperDoll'
import ClothingCatalog from './ClothingCatalog'
import SavedOutfits from './SavedOutfits'
import { producersApi, clothingItemsApi, outfitsApi } from '@/lib/api'
import type { Producer, ClothingItem, Outfit, DressedItem, ClothingCategory } from '@/lib/types'

export default function WardrobeApp() {
  const [producers, setProducers] = useState<Producer[]>([])
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([])
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [dressedItems, setDressedItems] = useState<DressedItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedProducer, setSelectedProducer] = useState<number | undefined>()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    loadClothingItems()
  }, [selectedCategory, selectedProducer])

  const loadData = async () => {
    try {
      const [producersData, outfitsData] = await Promise.all([
        producersApi.getAll(),
        outfitsApi.getAll(),
      ])
      setProducers(producersData)
      setOutfits(outfitsData)
      await loadClothingItems()
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadClothingItems = async () => {
    try {
      const items = await clothingItemsApi.getAll(selectedCategory, selectedProducer)
      setClothingItems(items)
    } catch (error) {
      console.error('Failed to load clothing items:', error)
    }
  }

  const handleDressItem = (item: ClothingItem) => {
    const maxZIndex = dressedItems.length > 0
      ? Math.max(...dressedItems.map(di => di.zIndex))
      : 0

    setDressedItems([...dressedItems, { item, zIndex: maxZIndex + 1 }])
  }

  const handleRemoveItem = (itemId: number) => {
    setDressedItems(dressedItems.filter(di => di.item.id !== itemId))
  }

  const handleClearAll = () => {
    setDressedItems([])
  }

  const handleSaveOutfit = async (name: string, description?: string) => {
    try {
      const outfitDto = {
        name,
        description,
        items: dressedItems.map(di => ({
          clothingItemId: di.item.id,
          zIndex: di.zIndex,
        })),
      }
      const newOutfit = await outfitsApi.create(outfitDto)
      setOutfits([newOutfit, ...outfits])
      alert('Outfit saved successfully!')
    } catch (error) {
      console.error('Failed to save outfit:', error)
      alert('Failed to save outfit')
    }
  }

  const handleLoadOutfit = (outfit: Outfit) => {
    const items: DressedItem[] = outfit.items.map(oi => ({
      item: oi.clothingItem,
      zIndex: oi.zIndex,
    }))
    setDressedItems(items)
  }

  const handleDeleteOutfit = async (id: number) => {
    try {
      await outfitsApi.delete(id)
      setOutfits(outfits.filter(o => o.id !== id))
    } catch (error) {
      console.error('Failed to delete outfit:', error)
      alert('Failed to delete outfit')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Paper Dolls Wardrobe
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <PaperDoll
            dressedItems={dressedItems}
            onRemoveItem={handleRemoveItem}
            onClearAll={handleClearAll}
            onSaveOutfit={handleSaveOutfit}
          />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <ClothingCatalog
            clothingItems={clothingItems}
            producers={producers}
            selectedCategory={selectedCategory}
            selectedProducer={selectedProducer}
            onCategoryChange={setSelectedCategory}
            onProducerChange={setSelectedProducer}
            onDressItem={handleDressItem}
          />

          <SavedOutfits
            outfits={outfits}
            onLoadOutfit={handleLoadOutfit}
            onDeleteOutfit={handleDeleteOutfit}
          />
        </div>
      </div>
    </div>
  )
}
