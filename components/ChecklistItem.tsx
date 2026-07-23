'use client';

import { motion } from 'framer-motion';
import type { ChecklistItem as ChecklistItemType } from '@/lib/types';
import { useTripStore } from '@/store/tripStore';

interface ChecklistItemProps {
  item: ChecklistItemType;
}

export default function ChecklistItemComponent({ item }: ChecklistItemProps) {
  const toggleChecklistItem = useTripStore((s) => s.toggleChecklistItem);

  const isOverdue = item.status === 'overdue';
  const isDone = item.status === 'done';

  const priorityColor = {
    high: 'border-l-red-400',
    medium: 'border-l-yellow-400',
    low: 'border-l-gray-300',
  }[item.priority];

  return (
    <motion.div
      layout
      className={`flex items-start gap-3 rounded-lg border-l-4 bg-white p-3 shadow-sm ${priorityColor} ${
        isOverdue ? 'bg-red-50' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={isDone}
        onChange={() => toggleChecklistItem(item.id)}
        className="mt-1 h-4 w-4 rounded accent-ixigo-orange"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p
            className={`text-sm font-medium ${isDone ? 'text-ixigo-gray line-through' : 'text-ixigo-dark'}`}
          >
            {item.title}
          </p>
          {isOverdue && (
            <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">
              OVERDUE
            </span>
          )}
        </div>
        <p className="text-xs text-ixigo-gray">{item.description}</p>
        <p className="mt-1 text-[10px] text-ixigo-gray">
          Due: {item.deadline}
        </p>
      </div>
    </motion.div>
  );
}

export function ChecklistGroup({
  category,
  items,
}: {
  category: string;
  items: ChecklistItemType[];
}) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-bold text-ixigo-dark">{category}</h4>
      <div className="space-y-2">
        {items.map((item) => (
          <ChecklistItemComponent key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
