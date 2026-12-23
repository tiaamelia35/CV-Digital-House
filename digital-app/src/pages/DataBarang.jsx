
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getBarang,
  tambahBarang,
  ubahBarang,
  hapusBarangAPI
} from "../services/barangService";

const dataAwal = [
  {
    id: "BRG-001",
    nama: "Box Kemasan Kraft M",
    kelompok: "Kemasan",
    ukuran: "20 x 15 x 8 cm",
    warna: "Cokelat Kraft",
    stok: 250,
    satuan: "Pcs",
    hargaSatuan: 16000,
    hargaJual: 25000,
  },
  {
    id: "BRG-002",
    nama: "Brosur Art Paper A4",
    kelompok: "Cetak Offset",
    ukuran: "21 x 29.7 cm",
    warna: "Full Color",
    stok: 45,
    satuan: "Rim",
    hargaSatuan: 1800,
    hargaJual: 3500,
  },
];

const formatRupiah = (angka) =>
  "Rp " + Number(angka).toLocaleString("id-ID");

const formKosong = {
  nama: "",
  kelompok: "",
  ukuran: "",
  warna: "",
  stok: "",
  satuan: "Pcs",
  hargaSatuan: "",
  hargaJual: "",
};

function DataBarang() {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterKelompok, setFilterKelompok] = useState("Semua Kelompok Barang");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalHapus, setModalHapus] = useState(false);
  const [editId, setEditId] = useState(null);
  const [hapusId, setHapusId] = useState(null);
  const [form, setForm] = useState(formKosong);
  const [dropdownKelompokTerbuka, setDropdownKelompokTerbuka] =
    useState(false);

  useEffect(() => {
  const ambilBarang = async () => {
    try {
      const data = await getBarang();
      setBarang(data);
    } catch (error) {
      alert("Gagal mengambil data barang: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  ambilBarang();
}, []);

  const kelompokStandar = [
    "Kemasan",
    "Cetak Offset",
    "Large Format",
    "Merchandise",
  ];

  const kelompokBarang = [
    ...new Set([
      ...kelompokStandar,
      ...barang.map((item) => item.kelompok).filter(Boolean),
    ]),
  ];

  const barangTampil = barang.filter((item) => {
    const cocokSearch =
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());

    const cocokKelompok =
      filterKelompok === "Semua Kelompok Barang" ||
      item.kelompok === filterKelompok;

    return cocokSearch && cocokKelompok;
  });

  const bukaTambah = () => {
    setEditId(null);
    setForm(formKosong);
    setModalOpen(true);
  };

  const bukaEdit = (item) => {
    setEditId(item.id);
    setForm({
      nama: item.nama,
      kelompok: item.kelompok,
      ukuran: item.ukuran,
      warna: item.warna,
      stok: item.stok,
      satuan: item.satuan,
      hargaSatuan: item.hargaSatuan,
      hargaJual: item.hargaJual,
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.kelompok) {
    alert("Silakan pilih kelompok barang.");
    return;
  }

  const dataBarang = {
    ...form,
    stok: Number(form.stok),
    hargaSatuan: Number(form.hargaSatuan),
    hargaJual: Number(form.hargaJual)
  };

  try {
    if (editId) {
      const hasil = await ubahBarang(editId, dataBarang);

      setBarang((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === editId ? hasil : item
        )
      );

      alert("Data barang berhasil diperbarui!");
    } else {
      const hasil = await tambahBarang(dataBarang);

      setBarang((sebelumnya) => [...sebelumnya, hasil]);

      alert("Barang berhasil ditambahkan!");
    }

    setModalOpen(false);
    setForm(formKosong);
    setEditId(null);

  } catch (error) {
    alert("Gagal menyimpan barang: " + error.message);
  }
};

  const konfirmasiHapus = (id) => {
    setHapusId(id);
    setModalHapus(true);
  };

  const hapusBarang = async () => {
  try {
    await hapusBarangAPI(hapusId);

    setBarang((sebelumnya) =>
      sebelumnya.filter((item) => item.id !== hapusId)
    );

    setModalHapus(false);
    setHapusId(null);

    alert("Barang berhasil dihapus!");

  } catch (error) {
    alert("Gagal menghapus barang: " + error.message);
  }
};

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30] font-['Inter']">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#183153] text-white lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-200">Desain & Produksi</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {[
            ["dashboard", "Dashboard", "/dashboard-desain-produksi", false],
            ["palette", "Persetujuan Desain", "/persetujuan-desain", false],
            ["inventory_2", "Data Barang", "/barang", true],
            ["layers", "Data Bahan", "/bahan", false],
            ["local_shipping", "Penerimaan Barang", "/penerimaan-barang", false],
          ].map(([icon, label, to, active]) => (
            <Link
              key={label}
              to={to}
              className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium ${
                active
                  ? "bg-[#2864A6] text-white"
                  : "text-[#D5E3FF] hover:bg-white/10"
              }`}
            >
              <span className="material-symbols-outlined text-xl">{icon}</span>
              {label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded px-3 py-2 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Konten */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between sticky top-0 z-20">
          <h1 className="font-semibold text-lg text-[#183153]">
            Mengelola Data Barang
          </h1>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#006A66] text-white flex items-center justify-center text-xs font-semibold">
              DL
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Dewi Lestari</p>
              <p className="text-xs text-gray-500">Desain & Produksi</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto">
          {/* Breadcrumb dan tombol tambah */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <Link to="/dashboard-desain-produksi" className="hover:text-[#183153]">
                Dashboard
              </Link>
              <span className="material-symbols-outlined text-base">
                chevron_right
              </span>
              <span className="text-[#183153] font-semibold">Data Barang</span>
            </nav>

            <Link to="/barang/tambah"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#183153] text-white hover:bg-[#2864A6] text-sm font-medium">
                <span className="material-symbols-outlined text-lg">add</span>
                Tambah Barang
</Link>
          </div>

          {/* Tabel barang */}
          <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm overflow-hidden">
            <div className="p-4 border-b border-[#D3DCE8] flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-72">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
                  search
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama atau ID barang..."
                  className="w-full pl-9 pr-3 py-2 rounded border border-[#D3DCE8] text-sm focus:ring-2 focus:ring-[#16A6A1] outline-none"
                />
              </div>

              <select
                value={filterKelompok}
                onChange={(e) => setFilterKelompok(e.target.value)}
                className="rounded border border-[#D3DCE8] px-3 py-2 text-sm"
              >
                <option>Semua Kelompok Barang</option>
                {kelompokBarang.map((kelompok) => (
                  <option key={kelompok}>{kelompok}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1100px]">
                <thead className="bg-[#EFF2F7] border-b border-[#D3DCE8]">
                  <tr>
                    {[
                      "ID Barang",
                      "Nama Barang",
                      "Kelompok",
                      "Ukuran",
                      "Warna",
                      "Persediaan",
                      "Harga Satuan",
                      "Harga Jual",
                      "Aksi",
                    ].map((judul) => (
                      <th key={judul} className="px-4 py-3 text-xs font-semibold text-gray-600 whitespace-nowrap">
                        {judul}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#D3DCE8]">
                  
                  {barangTampil.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F5F7FA]">
                      <td className="px-4 py-3.5 font-mono text-sm text-[#183153]">
                        {item.id}
                      </td>
                      <td className="px-4 py-3.5 text-sm font-medium">
                        {item.nama}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600">
                        {item.kelompok}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600">
                        {item.ukuran || "-"}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600">
                        {item.warna || "-"}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          item.stok <= 50
                            ? "bg-amber-100 text-amber-800"
                            : "bg-green-100 text-green-800"
                        }`}>
                          {item.stok} {item.satuan}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-gray-600 whitespace-nowrap">
                        {formatRupiah(item.hargaSatuan)}
                      </td>
                      <td className="px-4 py-3.5 text-sm whitespace-nowrap">
                        {formatRupiah(item.hargaJual)}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => bukaEdit(item)}
                          className="text-[#183153] hover:underline text-sm font-semibold mr-3"
                        >
                          Ubah
                        </button>
                        <button
                          onClick={() => konfirmasiHapus(item.id)}
                          className="text-red-600 hover:underline text-sm font-semibold"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}

                  {barangTampil.length === 0 && (
                    <tr>
                      <td colSpan="9" className="text-center py-10 text-sm text-gray-500">
                        Tidak ada data barang yang ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* Modal Tambah dan Edit */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#183153]/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#D3DCE8]">
              <h2 className="font-semibold text-lg text-[#183153]">
                {editId ? "Ubah Data Barang" : "Form Data Barang"}
              </h2>
              <button onClick={() => setModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-sm font-medium">Nama Barang *</span>
                <input name="nama" value={form.nama} onChange={handleChange} required className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
              </label>

              <div className="relative flex flex-col gap-1">
                <span className="text-sm font-medium">Kelompok Barang *</span>
                <button
                  type="button"
                  onClick={() =>
                    setDropdownKelompokTerbuka((terbuka) => !terbuka)
                  }
                  className="flex items-center justify-between rounded border border-[#183153] bg-white px-3 py-2 text-left text-sm text-black"
                >
                  <span className={form.kelompok ? "text-black" : "text-gray-400"}>
                    {form.kelompok || "Pilih Kelompok"}
                  </span>
                  <span className="material-symbols-outlined text-lg text-black">
                    expand_more
                  </span>
                </button>
                {dropdownKelompokTerbuka && (
                  <div className="absolute left-0 right-0 top-[68px] z-50 overflow-hidden rounded border border-[#183153] bg-white shadow-lg">
                    {kelompokStandar.map((kelompok) => (
                      <button
                        type="button"
                        key={kelompok}
                        onClick={() => {
                          setForm((sebelumnya) => ({
                            ...sebelumnya,
                            kelompok,
                          }));
                          setDropdownKelompokTerbuka(false);
                        }}
                        className="block w-full px-3 py-2 text-left text-sm text-black hover:bg-[#EFF2F7]"
                      >
                        {kelompok}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Ukuran</span>
                <input name="ukuran" value={form.ukuran} onChange={handleChange} className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Warna</span>
                <input name="warna" value={form.warna} onChange={handleChange} className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="text-sm font-medium">Stok *</span>
                  <input type="number" min="0" name="stok" value={form.stok} onChange={handleChange} required className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-sm font-medium">Satuan</span>
                  <select
                    name="satuan"
                    value={form.satuan}
                    onChange={handleChange}
                    style={{ colorScheme: "light" }}
                    className="w-full rounded border border-[#183153] bg-white px-3 py-2 text-sm text-black"
                  >
                    {["Pcs", "Rim", "Lembar", "Roll", "Unit"].map((satuan) => (
                      <option
                        key={satuan}
                        value={satuan}
                        className="bg-white text-black"
                      >
                        {satuan}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Harga Satuan (Rp) *</span>
                <input type="number" min="0" name="hargaSatuan" value={form.hargaSatuan} onChange={handleChange} required className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Harga Jual (Rp) *</span>
                <input type="number" min="0" name="hargaJual" value={form.hargaJual} onChange={handleChange} required className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
              </label>

              <div className="sm:col-span-2 flex justify-end gap-2 pt-4 border-t border-[#D3DCE8]">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded border border-[#D3DCE8] text-sm">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 rounded bg-[#183153] text-white hover:bg-[#2864A6] text-sm">
                  {editId ? "Simpan Perubahan" : "Simpan Barang"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Hapus */}
      {modalHapus && (
        <div className="fixed inset-0 z-50 bg-[#183153]/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-red-600">warning</span>
                <h2 className="font-semibold text-lg">Konfirmasi Hapus</h2>
              </div>
              <p className="text-sm text-gray-600">
                Apakah Anda yakin ingin menghapus data barang ini?
              </p>
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 bg-[#EFF2F7] border-t border-[#D3DCE8]">
              <button onClick={() => setModalHapus(false)} className="px-4 py-2 rounded border border-[#D3DCE8] text-sm">
                Batal
              </button>
              <button onClick={hapusBarang} className="px-4 py-2 rounded bg-red-600 text-white text-sm">
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataBarang;
