import { useState, useEffect, useCallback } from "react";
import { STORE_CONFIG } from "../config/store.config";

const CART_STORAGE_KEY = `cambalache_cart_${STORE_CONFIG.id}`;

function buildItemSignature(entry) {
  const optionsPart = JSON.stringify(entry.selectedOptions || []);
  const flavorsPart = JSON.stringify(entry.flavors || null);
  const notePart = (entry.note || "").trim().toLowerCase();
  return `${entry.productId}::${entry.flowType || "simple"}::${optionsPart}::${flavorsPart}::${notePart}`;
}

function loadInitialCart() {
  try {
    const raw = sessionStorage.getItem(CART_STORAGE_KEY);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Ignorar errores al limpiar la versión persistida anterior
    }

    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState(loadInitialCart);

  useEffect(() => {
    try {
      sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignorar errores de cuota de almacenamiento
    }
  }, [items]);

  const addItem = useCallback((newEntry) => {
    const signature = buildItemSignature(newEntry);
    const qtyToAdd = Math.max(1, Number(newEntry.quantity || 1));

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.signature === signature);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd,
        };
        return updated;
      }

      return [
        ...prev,
        {
          uid: `${signature}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          signature,
          productId: newEntry.productId,
          category: newEntry.category || "",
          name: newEntry.name,
          description: (newEntry.description || "").trim(),
          flowType: newEntry.flowType || "simple",
          unitPrice: newEntry.consultPrice ? null : Number(newEntry.unitPrice || 0),
          consultPrice: Boolean(newEntry.consultPrice),
          quantity: qtyToAdd,
          selectedOptions: newEntry.selectedOptions || [], // [{ groupTitle, label, priceDelta, qty }]
          flavors: newEntry.flavors || null, // para empanadas sueltas / doble / docena
          note: (newEntry.note || "").trim(),
        },
      ];
    });
  }, []);

  const updateItemQuantity = useCallback((uid, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.uid === uid ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const updateItemNote = useCallback((uid, note) => {
    setItems((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, note: note.trim() } : item
      )
    );
  }, []);

  const removeItem = useCallback((uid) => {
    setItems((prev) => prev.filter((item) => item.uid !== uid));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const restoreItems = useCallback((itemsToRestore) => {
    setItems((prev) => {
      const restored = [...prev];

      itemsToRestore.forEach((item) => {
        const existingIndex = restored.findIndex(
          (existing) => existing.signature === item.signature
        );

        if (existingIndex >= 0) {
          restored[existingIndex] = {
            ...restored[existingIndex],
            quantity: restored[existingIndex].quantity + item.quantity,
          };
        } else {
          restored.push(item);
        }
      });

      return restored;
    });
  }, []);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = items.reduce((acc, item) => {
    if (item.consultPrice || item.unitPrice === null) return acc;
    return acc + Number(item.unitPrice) * item.quantity;
  }, 0);

  const hasConsultItems = items.some((item) => item.consultPrice || item.unitPrice === null);

  return {
    items,
    totalCount,
    subtotal,
    hasConsultItems,
    addItem,
    updateItemQuantity,
    updateItemNote,
    removeItem,
    clearCart,
    restoreItems,
  };
}