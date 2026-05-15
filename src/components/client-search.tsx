"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Contragent } from "@/lib/types";

interface Props {
  phone: string;
  onPhoneChange: (v: string) => void;
  onSearch: () => void;
  contragents: Contragent[];
  selectedClient: Contragent | null;
  onSelect: (c: Contragent | null) => void;
  searching: boolean;
}

export function ClientSearch({
  phone,
  onPhoneChange,
  onSearch,
  contragents,
  selectedClient,
  onSelect,
  searching,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">2. Клиент</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Поиск клиента по телефону
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="Телефон"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
          />
          <Button
            variant="outline"
            size="icon"
            onClick={onSearch}
            disabled={searching}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden="true"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </Button>
        </div>
        {searching && (
          <p className="text-sm text-muted-foreground">Поиск...</p>
        )}
        <div className="space-y-1">
          <label className="text-sm font-medium">Найденный клиент</label>
          <Select
            value={selectedClient ? String(selectedClient.id) : ""}
            onValueChange={(val) => {
              const c = contragents.find((x) => String(x.id) === val);
              if (c) onSelect(c);
            }}
            disabled={contragents.length === 0}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Нет данных" />
            </SelectTrigger>
            <SelectContent>
              {contragents.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>
                  {c.name}
                  {c.phone ? ` (${c.phone})` : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {selectedClient && (
          <div className="flex items-center justify-between rounded-md border px-3 py-2">
            <span className="text-sm font-medium">
              {selectedClient.name}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onSelect(null);
                onPhoneChange("");
              }}
            >
              ✕
            </Button>
          </div>
        )}
        {!selectedClient && contragents.length === 0 && phone.length >= 3 && !searching && (
          <p className="text-sm text-muted-foreground">Клиент не найден</p>
        )}
      </CardContent>
    </Card>
  );
}
