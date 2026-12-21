import { useEffect, useState } from "react";
import { FINANCE_STORAGE_KEYS, readFinanceStorage, writeFinanceStorage } from "../services/financeStorage";

export function useSharedFinance(key, fallback = []) {
  const [value, setValue] = useState(() => readFinanceStorage(key, fallback));

  useEffect(() => {
    const refresh = (event) => {
      if (
        event.type === "storage" ||
        event.detail?.key === FINANCE_STORAGE_KEYS[key]
      ) {
        setValue(readFinanceStorage(key, fallback));
      }
    };
    window.addEventListener("storage", refresh);
    window.addEventListener("digitalHouseFinanceChanged", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("digitalHouseFinanceChanged", refresh);
    };
  }, [key]);

  const update = (next) => {
    const current = readFinanceStorage(key, fallback);
    const nextValue = typeof next === "function" ? next(current) : next;
    setValue(nextValue);
    writeFinanceStorage(key, nextValue);
  };

  return [value, update];
}
