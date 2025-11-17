'use client'

import type { Outfit } from '@/lib/types'

interface SavedOutfitsProps {
  outfits: Outfit[]
  onLoadOutfit: (outfit: Outfit) => void
  onDeleteOutfit: (id: number) => void
}

export default function SavedOutfits({
  outfits,
  onLoadOutfit,
  onDeleteOutfit,
}: SavedOutfitsProps) {
  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this outfit?')) {
      onDeleteOutfit(id)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Saved Outfits</h2>

      {outfits.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No saved outfits yet</p>
          <p className="text-sm mt-2">Create your first outfit and save it!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {outfits.map((outfit) => (
            <div
              key={outfit.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => onLoadOutfit(outfit)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800">
                    {outfit.name}
                  </h3>
                  {outfit.description && (
                    <p className="text-sm text-gray-600 mt-1">
                      {outfit.description}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {outfit.items.map((item, index) => (
                      <span
                        key={index}
                        className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                      >
                        {item.clothingItem.name}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {outfit.items.length} item{outfit.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <button
                  onClick={(e) => handleDelete(e, outfit.id)}
                  className="ml-4 text-red-500 hover:text-red-700 text-xl"
                  title="Delete outfit"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
