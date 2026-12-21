export const FINANCE_STORAGE_KEYS = {
  suppliers: "digitalHouseSuppliers",
  purchases: "digitalHousePurchases",
  receipts: "digitalHouseReceipts",
};

export const defaultSuppliers = [
  { id: "SUP-001", nama: "PT Kertas Jaya Makmur", telepon: "031-5541-220", alamat: "Jl. Rungkut Industri II No. 18, Surabaya" },
  { id: "SUP-002", nama: "CV Tinta Warna Sejati", telepon: "031-8432-910", alamat: "Jl. Margomulyo Permai Blok A-12, Surabaya" },
  { id: "SUP-003", nama: "UD Bahan Cetak Nusantara", telepon: "031-7654-118", alamat: "Jl. Raya Jemursari No. 40, Surabaya" },
  { id: "SUP-004", nama: "CV Media Grafika Prima", telepon: "031-9921-445", alamat: "Jl. Kertajaya Indah No. 27, Surabaya" },
  { id: "SUP-005", nama: "PT Solusi Packaging Indonesia", telepon: "031-5012-770", alamat: "Jl. Rungkut Industri Raya No. 9, Surabaya" },
];

export const defaultPurchases = [
  {
    id: "PO-2026-0054",
    supplierId: "SUP-001",
    supplierName: "PT Kertas Jaya Makmur",
    officer: "USR-004 — Budi Hartono",
    date: "13 Des 2026",
    status: "Menunggu Pengiriman",
    items: [
      { name: "Kertas Art Carton", quantity: "20 Rim", price: 8000000 },
      { name: "Tinta Cyan", quantity: "10 Botol", price: 6200000 },
    ],
  },
  {
    id: "PO-2026-0053",
    supplierId: "SUP-002",
    supplierName: "CV Tinta Warna Sejati",
    officer: "USR-004 — Budi Hartono",
    date: "10 Des 2026",
    status: "Diterima Lengkap",
    items: [{ name: "Tinta Cyan Eco-Solvent", quantity: "10 Botol", price: 6800000 }],
  },
];

export const defaultReceipts = [
  {
    id: "TRM-2026-0048",
    nomorPO: "PO-2026-0053",
    supplier: "CV Tinta Warna Sejati",
    idPengguna: "USR-003",
    tanggal: "2026-12-12",
    namaBarang: "Tinta Cyan Eco-Solvent",
    keterangan: "Diterima lengkap, kondisi baik",
  },
];

export function readFinanceStorage(key, fallback = []) {
  try {
    const stored = localStorage.getItem(FINANCE_STORAGE_KEYS[key]);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function writeFinanceStorage(key, value) {
  const storageKey = FINANCE_STORAGE_KEYS[key];
  localStorage.setItem(storageKey, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("digitalHouseFinanceChanged", { detail: { key: storageKey } }));
}
