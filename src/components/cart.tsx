'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { CartItem } from '@/lib/types';

interface Props {
  items: CartItem[];
  onUpdate: (id: number, field: 'quantity' | 'price', value: number) => void;
  onRemove: (id: number) => void;
}

export function Cart({ items, onUpdate, onRemove }: Props) {
  if (items.length === 0) {
    return (
      <p className='text-sm text-muted-foreground py-4 text-center'>
        Добавьте хотя бы один товар
      </p>
    );
  }

  return (
    <div className='space-y-2'>
      {items.map((item) => (
        <div
          key={item.nomenclature.id}
          className='rounded-md border p-3 space-y-2'
        >
          <div className='flex items-start justify-between gap-2'>
            <span className='text-sm font-medium leading-tight flex-1'>
              {item.nomenclature.name}
            </span>
            <Button
              variant='ghost'
              size='sm'
              className='h-6 w-6 p-0 shrink-0'
              onClick={() => onRemove(item.nomenclature.id)}
            >
              ✕
            </Button>
          </div>
          <div className='flex items-center gap-2'>
            <div className='flex-1'>
              <label className='text-xs text-muted-foreground'>Кол-во</label>
              <Input
                type='number'
                min={1}
                step={1}
                value={item.quantity}
                onChange={(e) =>
                  onUpdate(
                    item.nomenclature.id,
                    'quantity',
                    Number(e.target.value)
                  )
                }
                className='h-8 text-sm'
              />
            </div>
            <div className='flex-1'>
              <label className='text-xs text-muted-foreground'>Цена</label>
              <Input
                type='number'
                min={1}
                step={0.1}
                value={item.price}
                onChange={(e) =>
                  onUpdate(
                    item.nomenclature.id,
                    'price',
                    Number(e.target.value)
                  )
                }
                className='h-8 text-sm'
              />
            </div>
            <div className='flex-1'>
              <label className='text-xs text-muted-foreground'>Сумма</label>
              <div className='h-8 flex items-center text-sm font-medium'>
                {(item.price * item.quantity).toLocaleString()} ₽
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
