import React from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, X, Tag } from 'lucide-react'

export const SortableList = ({ items, onReorder, onRemove, variant = 'drawings' }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over.id) {
      const oldIndex = items.findIndex(item => item.drawingId === active.id)
      const newIndex = items.findIndex(item => item.drawingId === over.id)
      
      const newOrder = arrayMove(items, oldIndex, newIndex)
      onReorder(newOrder.map(item => item.drawingId))
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items.map(item => item.drawingId)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {items.map((item, index) => (
            <SortableItem
              key={item.drawingId}
              item={item}
              index={index}
              variant={variant}
              onRemove={onRemove}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}

const SortableItem = ({ item, index, variant, onRemove }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.drawingId })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
      >
        <GripVertical className="w-5 h-5" />
      </div>

      <div className="text-sm font-medium text-gray-600 w-8">
        {index + 1}
      </div>

      <img
        src={item.preview}
        alt={item.fileName}
        className="w-12 h-12 object-cover rounded-lg"
      />

      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 truncate">
          {item.fileName}
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="flex items-center space-x-1 mt-1">
            <Tag className="w-3 h-3 text-gray-400" />
            <div className="text-xs text-gray-500 truncate">
              {item.tags.join(', ')}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={() => onRemove(item.drawingId)}
        className="text-red-400 hover:text-red-600 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}