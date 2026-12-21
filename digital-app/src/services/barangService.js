const STORAGE_KEY = "digitalHouseBarang";

const defaultBarang = [
  { id: "BRG-001", nama: "Box Kemasan Kraft M", kelompok: "Kemasan", ukuran: "20 x 15 x 8 cm", warna: "Cokelat Kraft", stok: 250, satuan: "Pcs", hargaSatuan: 16000, hargaJual: 25000 },
  { id: "BRG-002", nama: "Brosur Art Paper A4", kelompok: "Cetak Offset", ukuran: "21 x 29.7 cm", warna: "Full Color", stok: 45, satuan: "Rim", hargaSatuan: 1800, hargaJual: 3500 }
];

const readBarang = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultBarang));
      return [...defaultBarang];
    }
    return JSON.parse(stored);
  } catch {
    return [...defaultBarang];
  }
};

const writeBarang = (barang) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(barang));
  window.dispatchEvent(new CustomEvent("digitalHouseBarangChanged"));
};

export const getBarang = async () => readBarang();

export const tambahBarang = async (data) => {
  const barang = readBarang();
  const nextNumber = barang.reduce((max, item) => {
    const number = Number(String(item.id).replace(/\D/g, ""));
    return Number.isFinite(number) ? Math.max(max, number) : max;
  }, 0) + 1;
  const added = { id: `BRG-${String(nextNumber).padStart(3, "0")}`, ...data };
  writeBarang([...barang, added]);
  return added;
};

export const ubahBarang = async (id, data) => {
  const barang = readBarang();
  const updated = barang.map((item) => (item.id === id ? { ...item, ...data, id } : item));
  writeBarang(updated);
  return updated.find((item) => item.id === id);
};

export const hapusBarangAPI = async (id) => {
  const barang = readBarang();
  writeBarang(barang.filter((item) => item.id !== id));
};
