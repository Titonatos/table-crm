'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Organization, Paybox, Warehouse, PriceType } from '@/lib/types';

interface Props {
  organizations: Organization[];
  payboxes: Paybox[];
  warehouses: Warehouse[];
  priceTypes: PriceType[];
  orgId: string;
  payboxId: string;
  warehouseId: string;
  priceTypeId: string;
  onOrgChange: (v: string | null) => void;
  onPayboxChange: (v: string | null) => void;
  onWarehouseChange: (v: string | null) => void;
  onPriceTypeChange: (v: string | null) => void;
}

export function SaleParams({
  organizations,
  payboxes,
  warehouses,
  priceTypes,
  orgId,
  payboxId,
  warehouseId,
  priceTypeId,
  onOrgChange,
  onPayboxChange,
  onWarehouseChange,
  onPriceTypeChange
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg'>3. Параметры продажи</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3'>
        <div>
          <Select value={orgId} onValueChange={onOrgChange}>
            <SelectTrigger>
              <SelectValue placeholder='Выберите организацию' />
            </SelectTrigger>
            <SelectContent>
              {organizations.map((o) => (
                <SelectItem key={o.id} value={String(o.id)}>
                  {o.id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Select value={payboxId} onValueChange={onPayboxChange}>
            <SelectTrigger>
              <SelectValue placeholder='Выберите счёт' />
            </SelectTrigger>
            <SelectContent>
              {payboxes.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  {p.name} ({p.balance.toLocaleString()} ₽)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Select value={warehouseId} onValueChange={onWarehouseChange}>
            <SelectTrigger>
              <SelectValue placeholder='Выберите склад' />
            </SelectTrigger>
            <SelectContent>
              {warehouses.map((w) => (
                <SelectItem key={w.id} value={String(w.id)}>
                  {w.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Select value={priceTypeId} onValueChange={onPriceTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder='Выберите тип цены' />
            </SelectTrigger>
            <SelectContent>
              {priceTypes.map((pt) => (
                <SelectItem key={pt.id} value={String(pt.id)}>
                  {pt.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
