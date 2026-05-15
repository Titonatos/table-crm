'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
  token: string;
  onTokenChange: (val: string) => void;
  onConnect: () => void;
  loading: boolean;
}

export function TokenInput({
  token,
  onTokenChange,
  onConnect,
  loading
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg'>1. Подключение кассы</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3'>
        <p className='text-sm text-muted-foreground'>
          Введите токен и загрузите справочники
        </p>
        <div className='flex gap-2'>
          <Input
            placeholder='Токен'
            value={token}
            onChange={(e) => onTokenChange(e.target.value)}
          />
          <Button onClick={onConnect} disabled={loading}>
            {loading ? 'Загрузка...' : 'Подключить'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
