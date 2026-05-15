"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type {
  Organization,
  Paybox,
  Warehouse,
  PriceType,
  Contragent,
  Nomenclature,
  CartItem,
  DocSaleCreate,
} from "@/lib/types";
import {
  fetchOrganizations,
  fetchPayboxes,
  fetchWarehouses,
  fetchPriceTypes,
  searchContragents,
  searchProducts,
  fetchProducts,
  createSale,
} from "@/lib/api";
import { toast } from "sonner";

const TOKEN_KEY = "tablecrm_token";

export function useOrderForm() {
  const [token, setToken] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem(TOKEN_KEY) ?? "";
    return "";
  });
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [payboxes, setPayboxes] = useState<Paybox[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [priceTypes, setPriceTypes] = useState<PriceType[]>([]);

  const [orgId, setOrgId] = useState("");
  const [payboxId, setPayboxId] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [priceTypeId, setPriceTypeId] = useState("");

  const [phone, setPhone] = useState("");
  const [contragents, setContragents] = useState<Contragent[]>([]);
  const [selectedClient, setSelectedClient] = useState<Contragent | null>(null);
  const [searchingClient, setSearchingClient] = useState(false);

  const [productQuery, setProductQuery] = useState("");
  const [allProducts, setAllProducts] = useState<Nomenclature[]>([]);
  const [products, setProducts] = useState<Nomenclature[]>([]);
  const [searchingProducts, setSearchingProducts] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const clientTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const storeToken = useCallback((val: string) => {
    setToken(val);
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, val);
    }
  }, []);

  const connect = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [orgs, paybs, whs, pts, prods] = await Promise.all([
        fetchOrganizations(token),
        fetchPayboxes(token),
        fetchWarehouses(token),
        fetchPriceTypes(token),
        fetchProducts(token),
      ]);
      setOrganizations(orgs.result ?? []);
      setPayboxes(paybs.result ?? []);
      setWarehouses(whs.result ?? []);
      setPriceTypes(pts.result ?? []);
      setAllProducts(prods.result ?? []);
      setProducts(prods.result ?? []);
      setConnected(true);
    } catch {
      setError("Ошибка подключения. Проверьте токен.");
      toast.error("Ошибка подключения. Проверьте токен.");
    } finally {
      setLoading(false);
    }
  }, [token]);

const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    if (token && !connected) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      connect();
    }
  }, [token, connected, connect]);

  const searchClientExplicit = useCallback(
    async (q: string) => {
      setPhone(q);
      if (!token) {
        setContragents([]);
        return;
      }
      setSearchingClient(true);
      try {
        const data = await searchContragents(token, q);
        const found = data.result ?? [];
        setContragents(found);
        if (found.length === 0) {
          toast.error("Клиент с таким телефоном не найден");
        }
      } catch {
        setContragents([]);
        toast.error("Ошибка при поиске клиента");
      } finally {
        setSearchingClient(false);
      }
    },
    [token],
  );

  const searchClient = useCallback(
    (q: string) => {
      setPhone(q);
      if (!token || q.length < 3) {
        setContragents([]);
        return;
      }
      if (clientTimer.current) clearTimeout(clientTimer.current);
      clientTimer.current = setTimeout(async () => {
        setSearchingClient(true);
        try {
          const data = await searchContragents(token, q);
          setContragents(data.result ?? []);
        } catch {
          setContragents([]);
        } finally {
          setSearchingClient(false);
        }
      }, 400);
    },
    [token],
  );

  const searchProd = useCallback(
    (q: string) => {
      setProductQuery(q);
      if (!token) {
        setProducts([]);
        return;
      }
      const filtered = q.trim()
        ? allProducts.filter((p) =>
            p.name.toLowerCase().includes(q.toLowerCase()),
          )
        : allProducts;
      setProducts(filtered);
    },
    [token, allProducts],
  );

  const addToCart = useCallback(
    (product: Nomenclature) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.nomenclature.id === product.id);
        if (existing) {
          return prev.map((c) =>
            c.nomenclature.id === product.id
              ? { ...c, quantity: c.quantity + 1 }
              : c,
          );
        }
        return [
          ...prev,
          {
            nomenclature: product,
            quantity: 1,
            price: product.price ?? 0,
            price_type: priceTypeId ? Number(priceTypeId) : undefined,
          },
        ];
      });
      },
    [priceTypeId],
  );

  const updateCartItem = useCallback(
    (id: number, field: "quantity" | "price", value: number) => {
      setCart((prev) =>
        prev.map((c) =>
          c.nomenclature.id === id ? { ...c, [field]: value } : c,
        ),
      );
    },
    [],
  );

  const removeFromCart = useCallback((id: number) => {
    setCart((prev) => prev.filter((c) => c.nomenclature.id !== id));
  }, []);

  const submit = useCallback(
    async (post: boolean) => {
      if (!token || !orgId) return;
      setSubmitting(true);
      setError("");
      try {
        const payload: DocSaleCreate[] = [
          {
            organization: Number(orgId),
            warehouse: warehouseId ? Number(warehouseId) : undefined,
            paybox: payboxId ? Number(payboxId) : undefined,
            client: selectedClient?.id,
            contragent: selectedClient?.id,
            comment: comment || undefined,
            status: post,
            goods: cart.map((c) => ({
              nomenclature: c.nomenclature.id,
              price: c.price,
              quantity: c.quantity,
              price_type: c.price_type,
            })),
          },
        ];
        await createSale(token, payload);
        toast.success(post ? "Продажа создана и проведена" : "Продажа создана");
        setCart([]);
        setComment("");
        setSelectedClient(null);
        setPhone("");
        setOrgId("");
        setPayboxId("");
        setWarehouseId("");
        setPriceTypeId("");
        setProductQuery("");
        setProducts(allProducts);
      } catch {
        setError("Ошибка при создании продажи.");
        toast.error("Ошибка при создании продажи.");
      } finally {
        setSubmitting(false);
      }
    },
    [token, orgId, warehouseId, payboxId, selectedClient, comment, cart, allProducts],
  );

  return {
    token,
    setToken: storeToken,
    connected,
    loading,
    error,
    connect,
    organizations,
    payboxes,
    warehouses,
    priceTypes,
    orgId,
    setOrgId: (v: string | null) => setOrgId(v ?? ""),
    payboxId,
    setPayboxId: (v: string | null) => setPayboxId(v ?? ""),
    warehouseId,
    setWarehouseId: (v: string | null) => setWarehouseId(v ?? ""),
    priceTypeId,
    setPriceTypeId: (v: string | null) => setPriceTypeId(v ?? ""),
    phone,
    setPhone,
    searchClient,
    searchClientExplicit,
    contragents,
    selectedClient,
    setSelectedClient,
    searchingClient,
    productQuery,
    searchProd,
    products,
    searchingProducts,
    addToCart,
    cart,
    updateCartItem,
    removeFromCart,
    comment,
    setComment,
    total,
    submitting,
    submit,
  };
}
