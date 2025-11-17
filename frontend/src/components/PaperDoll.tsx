'use client'

import { useState } from 'react'
import { useDrop } from 'react-dnd'
import Image from 'next/image'
import type { DressedItem, ClothingItem } from '@/lib/types'

interface PaperDollProps {
  dressedItems: DressedItem[]
  onRemoveItem: (itemId: number) => void
  onClearAll: () => void
  onSaveOutfit: (name: string, description?: string) => void
}

export default function PaperDoll({
  dressedItems,
  onRemoveItem,
  onClearAll,
  onSaveOutfit,
}: PaperDollProps) {
  const [outfitName, setOutfitName] = useState('')
  const [outfitDescription, setOutfitDescription] = useState('')

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'clothing-item',
    drop: (item: ClothingItem) => item,
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }))

  const handleSave = () => {
    if (!outfitName.trim()) {
      alert('Please enter an outfit name')
      return
    }
    if (dressedItems.length === 0) {
      alert('Please add some clothing items first')
      return
    }
    onSaveOutfit(outfitName, outfitDescription)
    setOutfitName('')
    setOutfitDescription('')
  }

  const sortedItems = [...dressedItems].sort((a, b) => a.zIndex - b.zIndex)

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Paper Doll</h2>

      <div
        ref={drop}
        className={`relative w-full aspect-[3/4] bg-gradient-to-b from-blue-50 to-pink-50 rounded-lg border-4 ${
          isOver ? 'border-blue-500 border-dashed' : 'border-gray-200'
        } overflow-hidden mb-4`}
      >
        {dressedItems.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-center p-4">
            <div>
              <p className="text-lg font-semibold">Drag clothing items here</p>
              <p className="text-sm mt-2">to dress up your paper doll!</p>
            </div>
          </div>
        ) : (
          sortedItems.map((dressedItem, index) => (
            <div
              key={`${dressedItem.item.id}-${index}`}
              className="absolute inset-0"
              style={{ zIndex: dressedItem.zIndex }}
            >
              <Image
                src={dressedItem.item.imageUrl}
                alt={dressedItem.item.name}
                fill
                className="object-contain cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => onRemoveItem(dressedItem.item.id)}
                title={`Click to remove ${dressedItem.item.name}`}
              />
            </div>
          ))
        )}
      </div>

      {dressedItems.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold mb-2 text-gray-700">Current Items:</h3>
          <ul className="space-y-1 max-h-32 overflow-y-auto">
            {dressedItems.map((di, index) => (
              <li
                key={`${di.item.id}-${index}`}
                className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
              >
                <span className="truncate">
                  {di.item.name} ({di.item.category})
                </span>
                <button
                  onClick={() => onRemoveItem(di.item.id)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={onClearAll}
            className="mt-2 w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
          >
            Clear All
          </button>
        </div>
      )}

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-3 text-gray-700">Save Outfit</h3>
        <input
          type="text"
          placeholder="Outfit name"
          value={outfitName}
          onChange={(e) => setOutfitName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Description (optional)"
          value={outfitDescription}
          onChange={(e) => setOutfitDescription(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows={2}
        />
        <button
          onClick={handleSave}
          disabled={dressedItems.length === 0}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Save Outfit
        </button>
      </div>
    </div>
  )
}
