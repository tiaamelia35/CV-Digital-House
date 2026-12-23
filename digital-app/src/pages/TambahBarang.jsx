
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function TambahBarang() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    kelompok: "",
    ukuran: "",
    warna: "",
    stok: "",
    satuan: "",
    hargaSatuan: "",
    hargaJual: "",
  });

  const [berhasil, setBerhasil] = useState(false);
  const [dropdownKelompokTerbuka, setDropdownKelompokTerbuka] =
    useState(false);
  const [dropdownSatuanTerbuka, setDropdownSatuanTerbuka] =
    useState(false);

  const margin = Number(form.hargaJual || 0) - Number(form.hargaSatuan || 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.kelompok) {
      alert("Silakan pilih kelompok barang.");
      return;
    }

    const dataLama = JSON.parse(
      localStorage.getItem("digitalHouseBarang") || "null"
    ) || [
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

    const nomorBaru =
      dataLama.reduce((terbesar, item) => {
        const nomor = Number(item.id.split("-")[1]);
        return nomor > terbesar ? nomor : terbesar;
      }, 0) + 1;

    const barangBaru = {
      id: `BRG-${String(nomorBaru).padStart(3, "0")}`,
      ...form,
      stok: Number(form.stok),
      hargaSatuan: Number(form.hargaSatuan),
      hargaJual: Number(form.hargaJual),
    };

    localStorage.setItem(
      "digitalHouseBarang",
      JSON.stringify([...dataLama, barangBaru])
    );

    setBerhasil(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30] font-['Inter']">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-200">Desain & Produksi</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <Link to="/dashboard-desain-produksi" className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link to="/persetujuan-desain" className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10">
            <span className="material-symbols-outlined">palette</span>
            Persetujuan Desain
          </Link>
          <Link to="/barang" className="flex items-center gap-3 px-3 py-2.5 rounded bg-[#2864A6] text-white">
            <span className="material-symbols-outlined">inventory_2</span>
            Data Barang
          </Link>
          <Link to="/bahan" className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10">
            <span className="material-symbols-outlined">layers</span>
            Data Bahan
          </Link>
          <Link to="/penerimaan-barang" className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10">
            <span className="material-symbols-outlined">local_shipping</span>
            Penerimaan Barang
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-blue-100 hover:bg-white/10 text-sm">
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Konten utama */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <Link to="/barang" className="text-gray-500 hover:text-[#183153]">
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <h1 className="font-semibold text-lg text-[#183153]">
              Tambah Barang Baru
            </h1>
          </div>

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

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-5xl w-full mx-auto">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <Link to="/dashboard-desain-produksi">Dashboard</Link>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <Link to="/barang">Data Barang</Link>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <span className="text-[#183153] font-semibold">Tambah Barang</span>
            </nav>

            <Link to="/barang" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D3DCE8] bg-white text-sm text-gray-600 hover:bg-gray-50">
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Kembali ke Data Barang
            </Link>
          </div>

          {berhasil && (
            <div className="rounded-lg border border-green-600 bg-green-100 text-green-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="font-semibold text-sm">
                  Barang baru berhasil ditambahkan ke Data Barang.
                </span>
              </div>
              <button onClick={() => navigate("/barang")} className="text-sm underline font-semibold">
                Lihat Daftar Barang
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Informasi Barang */}
            <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">
              <header className="border-b border-[#D3DCE8] pb-2">
                <h2 className="font-semibold text-[#183153]">1. Informasi Barang</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Identitas utama barang produksi yang akan digunakan pada pemesanan.
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">ID Barang (Otomatis)</span>
                  <input
                    readOnly
                    value={`BRG-${String(
                      (JSON.parse(localStorage.getItem("digitalHouseBarang") || "[]")
                        .reduce((max, item) => Math.max(max, Number(item.id.split("-")[1]) || 0), 0)) + 1
                    ).padStart(3, "0")}`}
                    className="rounded border border-[#D3DCE8] bg-[#EFF2F7] px-3 py-2 text-sm font-mono text-[#183153]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-xs font-semibold">Nama Barang *</span>
                  <input name="nama" value={form.nama} onChange={handleChange} required placeholder="Contoh: Box Kemasan Kraft L" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm focus:ring-2 focus:ring-[#2864A6] outline-none" />
                </label>

                <div className="relative flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Kelompok Barang *</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDropdownKelompokTerbuka((terbuka) => !terbuka)
                    }
                    className="flex items-center justify-between rounded border border-[#2864A6] bg-white px-3 py-2 text-left text-sm"
                  >
                    <span className={form.kelompok ? "text-black" : "text-[#98A2B3]"}>
                      {form.kelompok || "Pilih kelompok barang"}
                    </span>
                    <span className="material-symbols-outlined text-lg text-black">
                      expand_more
                    </span>
                  </button>
                  {dropdownKelompokTerbuka && (
                    <div className="absolute left-0 right-0 top-[58px] z-50 overflow-hidden rounded border border-[#183153] bg-white shadow-lg">
                      {["Kemasan", "Cetak Offset", "Large Format", "Merchandise"].map(
                        (kelompok) => (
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
                            className="block w-full bg-white px-3 py-2 text-left text-sm text-black hover:bg-[#EFF2F7]"
                          >
                            {kelompok}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Spesifikasi dan Stok */}
            <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">
              <header className="border-b border-[#D3DCE8] pb-2">
                <h2 className="font-semibold text-[#183153]">2. Spesifikasi Fisik & Persediaan</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Detail ukuran, warna, serta jumlah persediaan awal barang.
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Ukuran</span>
                  <input name="ukuran" value={form.ukuran} onChange={handleChange} placeholder="Misal: 25 x 20 x 10 cm" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Warna</span>
                  <input name="warna" value={form.warna} onChange={handleChange} placeholder="Misal: Cokelat Kraft" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Persediaan Barang *</span>
                  <input type="number" min="0" name="stok" value={form.stok} onChange={handleChange} required placeholder="Contoh: 100" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm placeholder:text-gray-400" />
                </label>

                <div className="relative flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Satuan</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDropdownSatuanTerbuka((terbuka) => !terbuka)
                    }
                    className="flex items-center justify-between rounded border border-[#2864A6] bg-white px-3 py-2 text-left text-sm"
                  >
                    <span className={form.satuan ? "text-black" : "text-[#98A2B3]"}>
                      {form.satuan || "Pilih satuan"}
                    </span>
                    <span className="material-symbols-outlined text-lg text-black">
                      expand_more
                    </span>
                  </button>
                  {dropdownSatuanTerbuka && (
                    <div className="absolute left-0 right-0 top-[58px] z-50 overflow-hidden rounded border border-[#183153] bg-white shadow-lg">
                      {["Pcs", "Rim", "Lembar", "Meter"].map((satuan) => (
                        <button
                          type="button"
                          key={satuan}
                          onClick={() => {
                            setForm((sebelumnya) => ({
                              ...sebelumnya,
                              satuan,
                            }));
                            setDropdownSatuanTerbuka(false);
                          }}
                          className="block w-full bg-white px-3 py-2 text-left text-sm text-black hover:bg-[#EFF2F7]"
                        >
                          {satuan}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Informasi Harga */}
            <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">
              <header className="border-b border-[#D3DCE8] pb-2">
                <h2 className="font-semibold text-[#183153]">3. Informasi Harga</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Tentukan harga satuan (modal) dan harga jual ke pelanggan.
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Harga Satuan / Modal (Rp) *</span>
                  <input type="number" min="0" name="hargaSatuan" value={form.hargaSatuan} onChange={handleChange} required placeholder="Contoh: 18000" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm placeholder:text-gray-400" />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold">Harga Jual (Rp) *</span>
                  <input type="number" min="0" name="hargaJual" value={form.hargaJual} onChange={handleChange} required placeholder="Contoh: 28000" className="rounded border border-[#D3DCE8] px-3 py-2 text-sm placeholder:text-gray-400" />
                </label>

                <div className="rounded border border-[#D3DCE8] bg-[#EFF2F7] px-4 py-2">
                  <p className="text-xs text-gray-500">Estimasi Margin per Unit</p>
                  <p className="font-semibold text-lg text-[#006A66]">
                    Rp {margin.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>
            </section>

            {/* Tombol */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Link to="/barang" className="px-4 py-2 rounded border border-[#D3DCE8] bg-white text-sm text-gray-600 hover:bg-gray-50">
                Batal
              </Link>
              <button type="submit" className="px-4 py-2 rounded bg-[#183153] text-white text-sm font-semibold hover:bg-[#2864A6]">
                Simpan Barang
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default TambahBarang;
