'use client';

import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Nomenclature } from '@/lib/types';

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
  products: Nomenclature[];
  searching: boolean;
  onAdd: (product: Nomenclature) => void;
  cartIds: Set<number>;
}

export function ProductSearch({
  query,
  onQueryChange,
  products,
  searching,
  onAdd,
  cartIds,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg'>4. Товары</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3'>
        <p className='text-sm text-muted-foreground'>
          Поиск и добавление номенклатуры
        </p>
          <Input
            placeholder='Поиск товара по названию'
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <ScrollArea className='h-56 rounded-xl border'>
            <div className='space-y-1 p-2'>
              {searching && (
                <p className='px-2 py-4 text-sm text-muted-foreground'>
                  Поиск...
                </p>
              )}
              {!searching && products.length === 0 && query.length > 0 && (
                <p className='px-2 py-4 text-sm text-muted-foreground'>
                  Товары не найдены
                </p>
              )}
              {!searching && products.length === 0 && query.length === 0 && (
                <p className='px-2 py-4 text-sm text-muted-foreground'>
                  Товары не найдены
                </p>
              )}
            {products.map((p) => {
              const inCart = cartIds.has(p.id);
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-lg px-3 py-2"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{p.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {p.price != null ? `${p.price.toLocaleString()} ₽` : "Цена не указана"}
                    </div>
                  </div>
                  <button
                    className={`ml-2 shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      inCart
                        ? 'bg-green-600 text-white hover:bg-green-600'
                        : 'bg-primary text-primary-foreground hover:bg-primary/80'
                    }`}
                    onClick={() => onAdd(p)}
                  >
                    {inCart ? 'В корзине' : 'Добавить'}
                  </button>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
