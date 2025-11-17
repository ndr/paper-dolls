'use client'

import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import WardrobeApp from '@/components/WardrobeApp'

export default function Home() {
  return (
    <DndProvider backend={HTML5Backend}>
      <main className="min-h-screen">
        <WardrobeApp />
      </main>
    </DndProvider>
  )
}
