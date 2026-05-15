'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Toaster } from 'sonner';
import { TokenInput } from './token-input';
import { ClientSearch } from './client-search';
import { SaleParams } from './sale-params';
import { ProductSearch } from './product-search';
import { Cart } from './cart';
import { useOrderForm } from '@/hooks/use-order-form';

export function OrderForm() {
  const f = useOrderForm();

  if (!f.connected) {
    return (
      <div className='mx-auto w-full max-w-md space-y-4 p-4'>
        <Toaster position="top-center" />
        <h1 className='text-xl font-bold text-center'>Мобильный заказ</h1>
        <p className='text-sm text-center text-muted-foreground'>
          WebApp для создания продажи и проведения в один клик.
        </p>
        <Badge variant="destructive" className="gap-1.5 w-fit mx-auto">
          <span className="size-2 rounded-full bg-current" />
          Касса не подключена
        </Badge>
        <TokenInput
          token={f.token}
          onTokenChange={f.setToken}
          onConnect={f.connect}
          loading={f.loading}
        />
        {f.error && (
          <p className='text-sm text-destructive text-center'>{f.error}</p>
        )}
      </div>
    );
  }

  const canSubmit =
    f.orgId &&
    f.payboxId &&
    f.warehouseId &&
    f.cart.length > 0;

  return (
    <div className='mx-auto w-full max-w-md space-y-4 p-4 pb-8'>
      <Toaster position="top-center" />
      <h1 className='text-xl font-bold text-center'>Мобильный заказ</h1>

      <Badge variant={f.connected ? "default" : "destructive"} className="gap-1.5 w-fit mx-auto">
        <span className={`size-2 rounded-full ${f.connected ? 'bg-green-500' : 'bg-current'}`} />
        {f.connected ? 'Касса подключена' : 'Касса не подключена'}
      </Badge>

      <TokenInput
        token={f.token}
        onTokenChange={f.setToken}
        onConnect={f.connect}
        loading={f.loading}
      />

      <ClientSearch
        phone={f.phone}
        onPhoneChange={f.setPhone}
        onSearch={() => f.searchClientExplicit(f.phone)}
        contragents={f.contragents}
        selectedClient={f.selectedClient}
        onSelect={(c) => {
          f.setSelectedClient(c);
          if (c?.phone) f.searchClient(c.phone);
        }}
        searching={f.searchingClient}
      />

      <SaleParams
        organizations={f.organizations}
        payboxes={f.payboxes}
        warehouses={f.warehouses}
        priceTypes={f.priceTypes}
        orgId={f.orgId}
        payboxId={f.payboxId}
        warehouseId={f.warehouseId}
        priceTypeId={f.priceTypeId}
        onOrgChange={f.setOrgId}
        onPayboxChange={f.setPayboxId}
        onWarehouseChange={f.setWarehouseId}
        onPriceTypeChange={f.setPriceTypeId}
      />

<ProductSearch
        query={f.productQuery}
        onQueryChange={f.searchProd}
        products={f.products}
        searching={f.searchingProducts}
        onAdd={f.addToCart}
        cartIds={new Set(f.cart.map((c) => c.nomenclature.id))}
      />

      <div>
        <h2 className='text-sm font-semibold mb-2'>Корзина</h2>
        <Cart
          items={f.cart}
          onUpdate={f.updateCartItem}
          onRemove={f.removeFromCart}
        />
      </div>

      <div>
        <label className='text-sm font-semibold'>Комментарий</label>
        <Textarea
          placeholder='Комментарий к продаже'
          value={f.comment}
          onChange={(e) => f.setComment(e.target.value)}
          className='mt-1'
        />
      </div>

      <Separator />

      <div className='flex items-center justify-between'>
        <span className='text-base font-bold'>Итого</span>
        <span className='text-lg font-bold'>{f.total.toLocaleString()} ₽</span>
      </div>

      {f.error && (
        <p className='text-sm text-destructive text-center'>{f.error}</p>
      )}

      <div className='flex gap-2'>
        <Button
          className='flex-1'
          variant='outline'
          disabled={f.submitting || !canSubmit}
          onClick={() => f.submit(false)}
        >
          {f.submitting ? 'Создание...' : 'Создать продажу'}
        </Button>
        <Button
          className='flex-1'
          disabled={f.submitting || !canSubmit}
          onClick={() => f.submit(true)}
        >
          {f.submitting ? 'Создание...' : 'Создать и провести'}
        </Button>
      </div>
    </div>
  );
}
