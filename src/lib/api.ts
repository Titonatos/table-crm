import type {
  Organization,
  Paybox,
  Warehouse,
  PriceType,
  Contragent,
  Nomenclature,
  DocSaleCreate,
  ApiListResponse,
} from "./types";

interface NomenclaturePrice {
  price: number;
  price_type: string;
}

interface ApiNomenclatureRaw {
  id: number;
  name: string;
  code?: string;
  unit?: string;
  prices?: NomenclaturePrice[] | null;
}

function mapNomenclature(raw: ApiNomenclatureRaw): Nomenclature {
  return {
    id: raw.id,
    name: raw.name,
    code: raw.code,
    unit: raw.unit,
    price: raw.prices?.[0]?.price,
  };
}

async function get<T>(resource: string, token: string, params?: Record<string, string>) {
  const qs = new URLSearchParams({ token, ...params });
  const res = await fetch(`/api/tablecrm/${resource}?${qs}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

async function post<T>(resource: string, token: string, body: unknown) {
  const res = await fetch(`/api/tablecrm/${resource}?token=${token}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

export function fetchOrganizations(token: string) {
  return get<ApiListResponse<Organization>>("organizations", token);
}

export function fetchPayboxes(token: string) {
  return get<ApiListResponse<Paybox>>("payboxes", token);
}

export function fetchWarehouses(token: string) {
  return get<ApiListResponse<Warehouse>>("warehouses", token);
}

export function fetchPriceTypes(token: string) {
  return get<ApiListResponse<PriceType>>("price_types", token);
}

export function searchContragents(token: string, phone: string) {
  return get<ApiListResponse<Contragent>>("contragents", token, { phone });
}

export async function fetchProducts(token: string) {
  const qs = new URLSearchParams({ token, name: "", with_prices: "true" });
  const res = await fetch(`/api/tablecrm/nomenclature?${qs}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data: ApiListResponse<ApiNomenclatureRaw> = await res.json();
  return { ...data, result: (data.result ?? []).map(mapNomenclature) };
}

export async function searchProducts(token: string, name: string) {
  const qs = new URLSearchParams({ token, name, with_prices: "true" });
  const res = await fetch(`/api/tablecrm/nomenclature?${qs}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data: ApiListResponse<ApiNomenclatureRaw> = await res.json();
  return { ...data, result: (data.result ?? []).map(mapNomenclature) };
}

export function createSale(
  token: string,
  payload: DocSaleCreate[],
) {
  return post<unknown>("docs_sales", token, payload);
}
