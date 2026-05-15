export interface Organization {
  id: number;
  name: string;
  inn?: string;
}

export interface Paybox {
  id: number;
  name: string;
  balance: number;
  organization_id?: number;
}

export interface Warehouse {
  id: number;
  name: string;
  organization_id?: number;
}

export interface PriceType {
  id: number;
  name: string;
}

export interface Contragent {
  id: number;
  name: string;
  phone?: string;
}

export interface Nomenclature {
  id: number;
  name: string;
  price?: number;
  code?: string;
  unit?: string;
}

export interface CartItem {
  nomenclature: Nomenclature;
  quantity: number;
  price: number;
  price_type?: number;
}

export interface DocSaleItem {
  nomenclature: number;
  price: number;
  quantity: number;
  price_type?: number;
}

export interface DocSaleCreate {
  organization: number;
  warehouse?: number;
  paybox?: number;
  client?: number;
  contragent?: number;
  comment?: string;
  status?: boolean;
  goods: DocSaleItem[];
}

export interface ApiListResponse<T> {
  result: T[];
  count?: number;
}
