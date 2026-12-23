
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const pesananAwal = [
  {
    nomor: "ORD-2026-0142",
    pelanggan: "PLG-001",
    pengguna: "USR-002",
    tanggal: "2026-12-14",
    estimasi: "2026-12-21",
    po: "PO-SA-889",
    produk: [
      {
        barang: "BRG-001 — Box Kemasan Kraft M",
        jumlah: 500,
        harga: 25000,
      },
    ],
    jenis: "Kemasan Box Makanan",
    bahan: "Karton Duplex 310gsm + Laminasi Doff",
    ukuran: "20 x 15 x 8 cm",
    warna: "Navy & Emas (CMYK + Spot)",
    logo: "Emboss logo PT Sinar Abadi di tutup atas",
    desain: "Desain baru sesuai referensi brand guideline",
    catatan: "",
    status: "Menunggu Desain",
  },
  {
    nomor: "ORD-2026-0141",
    pelanggan: "PLG-004",
    pengguna: "USR-002",
    tanggal: "2026-12-13",
    estimasi: "2026-12-19",
    po: "",
    produk: [
      {
        barang: "BRG-002 — Brosur Art Paper A4",
        jumlah: 300,
        harga: 26000,
      },
    ],
    jenis: "Paper Bag Custom",
    bahan: "Kraft 210gsm",
    ukuran: "25 x 30 x 10 cm",
    warna: "",
    logo: "",
    desain: "",
    catatan: "",
    status: "Dalam Proses",
  },
];

const produkTersedia = [
  "BRG-001 — Box Kemasan Kraft M",
  "BRG-002 — Brosur Art Paper A4",
  "BRG-003 — Spanduk Flexy 3x1m",
];

const formAwal = {
  pelanggan: "",
  po: "",
  tanggal: "",
  estimasi: "",
  status: "Baru",
  produk: [{ barang: "", jumlah: "", harga: "" }],
  jenis: "",
  bahan: "",
  ukuran: "",
  warna: "",
  logo: "",
  desain: "",
  catatan: "",
};

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
  if (!tanggal) return "-";

  return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ManajemenPesanan() {
  const navigate = useNavigate();
  // Mengambil data pesanan tanpa menghilangkan data awal.
  const [pesanan, setPesanan] = useState(() => {
    const tersimpan = localStorage.getItem("dataPesanan");

    if (!tersimpan) {
      localStorage.setItem("dataPesanan", JSON.stringify(pesananAwal));
      return pesananAwal;
    }

    try {
      const dataTersimpan = JSON.parse(tersimpan);
      const gabungan = [...pesananAwal];

      dataTersimpan.forEach((item) => {
        const index = gabungan.findIndex(
          (data) => data.nomor === item.nomor
        );

        if (index === -1) {
          gabungan.push(item);
        } else {
          gabungan[index] = item;
        }
      });

      localStorage.setItem("dataPesanan", JSON.stringify(gabungan));
      return gabungan;
    } catch {
      localStorage.setItem("dataPesanan", JSON.stringify(pesananAwal));
      return pesananAwal;
    }
  });

  // Mengambil data pelanggan dari halaman Data Pelanggan.
  const [pelanggan] = useState(() => {
    const pelangganAwal = [
      { id: "PLG-001", nama: "Hendra Wijaya" },
      { id: "PLG-002", nama: "Ratna Sari" },
      { id: "PLG-003", nama: "Dimas Prakoso" },
      { id: "PLG-004", nama: "Nadia Kusuma" },
    ];

    try {
      const tersimpan = localStorage.getItem("dataPelanggan");
      const dataTersimpan = tersimpan ? JSON.parse(tersimpan) : pelangganAwal;

      if (!Array.isArray(dataTersimpan)) return pelangganAwal;

      const gabungan = [...dataTersimpan];
      pelangganAwal.forEach((defaultPelanggan) => {
        if (
          !gabungan.some(
            (item) => String(item.id) === String(defaultPelanggan.id)
          )
        ) {
          gabungan.push(defaultPelanggan);
        }
      });

      return gabungan.sort((a, b) =>
        String(a.id).localeCompare(String(b.id), undefined, {
          numeric: true,
        })
      );
    } catch {
      return pelangganAwal;
    }
  });

  const [tampilan, setTampilan] = useState("list");
  const [pesananDipilih, setPesananDipilih] = useState(null);
  const [form, setForm] = useState(formAwal);
  const [modeEdit, setModeEdit] = useState(false);
  const [nomorEdit, setNomorEdit] = useState(null);
  const [kataKunci, setKataKunci] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterTanggal, setFilterTanggal] = useState("");
  const [pesan, setPesan] = useState("");
  const [tampilRiwayatPembayaran, setTampilRiwayatPembayaran] = useState(false);

  const totalJumlah = form.produk.reduce(
    (total, item) => total + Number(item.jumlah || 0),
    0
  );

  const totalHarga = form.produk.reduce(
    (total, item) =>
      total + Number(item.jumlah || 0) * Number(item.harga || 0),
    0
  );

  const hasilFilter = pesanan.filter((item) => {
    const cocokKataKunci =
      item.nomor.toLowerCase().includes(kataKunci.toLowerCase()) ||
      item.pelanggan.toLowerCase().includes(kataKunci.toLowerCase()) ||
      (item.po || "").toLowerCase().includes(kataKunci.toLowerCase());

    const cocokStatus =
      filterStatus === "" || item.status === filterStatus;

    const cocokTanggal =
      filterTanggal === "" || item.tanggal === filterTanggal;

    return cocokKataKunci && cocokStatus && cocokTanggal;
  });

  // Menyimpan perubahan ke state dan localStorage.
  function simpanData(data) {
    setPesanan(data);
    localStorage.setItem("dataPesanan", JSON.stringify(data));
  }

  // Membuat nomor pesanan otomatis.
  function nomorPesananBerikutnya() {
    const nomorTerakhir = Math.max(
      0,
      ...pesanan.map(
        (item) => Number(item.nomor.split("-")[2]) || 0
      )
    );

    return "ORD-2026-" + String(nomorTerakhir + 1).padStart(4, "0");
  }

  // Membuat nomor Purchase Order otomatis.
  function nomorPOBerikutnya() {
    const nomorTerakhir = Math.max(
      0,
      ...pesanan.map((item) => {
        const angka = String(item.po || "").match(/(\d+)$/);
        return angka ? Number(angka[1]) : 0;
      })
    );

    return "PO-2026-" + String(nomorTerakhir + 1).padStart(4, "0");
  }

  function bukaForm(item = null) {
    if (item) {
      setForm({
        pelanggan: item.pelanggan,
        po: item.po || nomorPOBerikutnya(),
        tanggal: item.tanggal,
        estimasi: item.estimasi,
        status: item.status,
        produk: item.produk.map((produk) => ({ ...produk })),
        jenis: item.jenis || "",
        bahan: item.bahan || "",
        ukuran: item.ukuran || "",
        warna: item.warna || "",
        logo: item.logo || "",
        desain: item.desain || "",
        catatan: item.catatan || "",
      });

      setModeEdit(true);
      setNomorEdit(item.nomor);
    } else {
      setForm({
        ...formAwal,
        po: nomorPOBerikutnya(),
        produk: [{ ...formAwal.produk[0] }],
      });

      setModeEdit(false);
      setNomorEdit(null);
    }

    setPesan("");
    setTampilan("form");
  }

  function ubahForm(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function ubahProduk(index, field, value) {
    const produkBaru = [...form.produk];

    produkBaru[index] = {
      ...produkBaru[index],
      [field]: value,
    };

    setForm({ ...form, produk: produkBaru });
  }

  function tambahBarisProduk() {
    setForm({
      ...form,
      produk: [
        ...form.produk,
        { barang: "", jumlah: "", harga: "" },
      ],
    });
  }

  function hapusBarisProduk(index) {
    if (form.produk.length === 1) {
      setPesan("Minimal harus ada satu produk.");
      return;
    }

    setForm({
      ...form,
      produk: form.produk.filter((_, i) => i !== index),
    });
  }

  // Menyimpan pesanan baru, draft, atau hasil edit.
  function simpanPesanan(e, sebagaiDraft = false) {
    if (e) e.preventDefault();

    if (!form.pelanggan) {
      setPesan("Silakan pilih pelanggan terlebih dahulu.");
      return;
    }

    if (
      form.produk.length === 0 ||
      form.produk.some(
        (item) =>
          !item.barang ||
          Number(item.jumlah) < 1 ||
          Number(item.harga) < 0
      )
    ) {
      setPesan("Periksa kembali rincian produk pesanan.");
      return;
    }

    const dataForm = {
      ...form,
      status: sebagaiDraft ? "Draft" : form.status,
      produk: form.produk.map((item) => ({
        ...item,
        jumlah: Number(item.jumlah),
        harga: Number(item.harga),
      })),
    };

    let dataBaru;

    if (modeEdit) {
      dataBaru = pesanan.map((item) =>
        item.nomor === nomorEdit
          ? {
              ...dataForm,
              nomor: nomorEdit,
              pengguna: item.pengguna || "USR-002",
            }
          : item
      );

      setPesan("Data pesanan berhasil diperbarui.");
    } else {
      const pesananBaru = {
        ...dataForm,
        nomor: nomorPesananBerikutnya(),
        pengguna: "USR-002",
      };

      dataBaru = [...pesanan, pesananBaru];
      setPesananDipilih(pesananBaru);

      setPesan(
        sebagaiDraft
          ? "Pesanan berhasil disimpan sebagai draft."
          : "Data pesanan berhasil disimpan."
      );
    }

    simpanData(dataBaru);
    setTampilan("list");
  }

  function bukaDetail(item) {
    setPesananDipilih(item);
    setTampilan("detail");
  }

  function namaPelanggan(id) {
    const ditemukan = pelanggan.find((item) => item.id === id);
    return ditemukan ? ditemukan.nama : id;
  }

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-[#183153] text-white min-h-screen">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Marketing</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          <Link
            to="/dashboard-marketing"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10"
          >
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>

          <Link
            to="/pelanggan"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-blue-100 hover:bg-white/10"
          >
            <span className="material-symbols-outlined">groups</span>
            Data Pelanggan
          </Link>

          <Link
            to="/pesanan"
            className="flex items-center gap-3 px-3 py-2.5 rounded bg-[#2864A6] text-white"
          >
            <span className="material-symbols-outlined">receipt_long</span>
            Mengelola Pesanan
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 rounded text-blue-100 hover:bg-white/10"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-lg font-semibold text-[#183153]">
            Mengelola Pesanan
          </h1>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#2864A6] text-white flex items-center justify-center text-sm font-semibold">
              AP
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Andi Pratama</p>
              <p className="text-xs text-gray-500">Marketing</p>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-6 space-y-6">
          {/* BREADCRUMB DAN TOMBOL */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <Link to="/dashboard-marketing" className="hover:text-[#183153]">
                Dashboard
              </Link>
              <span>›</span>
              <span className="font-semibold text-[#183153]">
                Mengelola Pesanan
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTampilan("list")}
                className="px-3 py-2 rounded bg-white border text-sm"
              >
                Daftar Pesanan
              </button>

              <button
                onClick={() =>
                  pesananDipilih
                    ? bukaDetail(pesananDipilih)
                    : pesanan.length > 0
                    ? bukaDetail(pesanan[0])
                    : setPesan("Belum ada pesanan.")
                }
                className="px-3 py-2 rounded bg-white border text-sm"
              >
                Detail Pesanan
              </button>

              <button
                onClick={() => bukaForm()}
                className="px-4 py-2 rounded bg-[#183153] text-white text-sm hover:bg-[#2864A6] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">add</span>
                Buat Pesanan
              </button>
            </div>
          </div>

          {/* NOTIFIKASI */}
          {pesan && (
            <div className="rounded-md border border-green-300 bg-green-50 text-green-800 px-4 py-3 flex justify-between items-center text-sm">
              <span>{pesan}</span>
              <button onClick={() => setPesan("")}>✕</button>
            </div>
          )}

          {/* DAFTAR PESANAN */}
          {tampilan === "list" && (
            <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm overflow-hidden">
              <div className="p-4 border-b flex flex-wrap items-center gap-3">
                <input
                  type="search"
                  value={kataKunci}
                  onChange={(e) => setKataKunci(e.target.value)}
                  placeholder="Cari no. pesanan, pelanggan, PO..."
                  className="w-full sm:w-72 rounded border border-[#D3DCE8] px-3 py-2 text-sm"
                />

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="rounded border border-[#D3DCE8] px-3 py-2 text-sm"
                >
                  <option value="">Semua Status</option>
                  <option>Draft</option>
                  <option>Baru</option>
                  <option>Menunggu Desain</option>
                  <option>Dalam Proses</option>
                  <option>Selesai</option>
                </select>

                <input
                  type="date"
                  value={filterTanggal}
                  onChange={(e) => setFilterTanggal(e.target.value)}
                  aria-label="Filter tanggal pesanan"
                  className="rounded border border-[#D3DCE8] px-3 py-2 text-sm"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#EFF2F7] border-b">
                    <tr>
                      {[
                        "Nomor Pesanan",
                        "ID Pelanggan",
                        "ID Pengguna",
                        "Tanggal Pesan",
                        "Estimasi Selesai",
                        "Rincian Pesanan",
                        "Jumlah",
                        "Ukuran",
                        "Bahan",
                        "Spesifikasi Sablon",
                        "Total Tagihan",
                        "Status Produksi",
                        "Aksi",
                      ].map((judul) => (
                        <th
                          key={judul}
                          className="px-3 py-3 text-xs font-semibold text-gray-600 whitespace-nowrap"
                        >
                          {judul}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {hasilFilter.map((item) => {
                      const jumlah = item.produk.reduce(
                        (total, p) => total + Number(p.jumlah || 0),
                        0
                      );

                      const total = item.produk.reduce(
                        (sum, p) =>
                          sum +
                          Number(p.jumlah || 0) * Number(p.harga || 0),
                        0
                      );

                      return (
                        <tr key={item.nomor} className="hover:bg-gray-50">
                          <td className="px-3 py-4 font-mono text-sm text-[#183153] whitespace-nowrap">
                            {item.nomor}
                          </td>
                          <td className="px-3 py-4 font-mono text-sm whitespace-nowrap">
                            {item.pelanggan}
                          </td>
                          <td className="px-3 py-4 font-mono text-sm text-gray-500 whitespace-nowrap">
                            {item.pengguna}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {formatTanggal(item.tanggal)}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {formatTanggal(item.estimasi)}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {item.produk.map((p) => p.barang).join(", ")}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {jumlah} Pcs
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {item.ukuran || "-"}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {item.bahan || "-"}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {item.warna || "-"}
                          </td>
                          <td className="px-3 py-4 text-sm whitespace-nowrap">
                            {formatRupiah(total)}
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap">
                            <span className="inline-block px-2.5 py-1 rounded-full bg-[#EFF2F7] text-gray-700 text-xs">
                              {item.status}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-right whitespace-nowrap">
                            <button
                              onClick={() => bukaDetail(item)}
                              className="text-[#2864A6] hover:underline text-sm mr-2"
                            >
                              Detail
                            </button>
                            <button
                              onClick={() => bukaForm(item)}
                              className="text-[#183153] hover:underline text-sm"
                            >
                              Ubah
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {hasilFilter.length === 0 && (
                      <tr>
                        <td
                          colSpan="13"
                          className="p-10 text-center text-gray-500 text-sm"
                        >
                          Tidak ada pesanan yang sesuai.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* FORM BUAT / UBAH PESANAN */}
          {tampilan === "form" && (
            <form onSubmit={(e) => simpanPesanan(e, false)} className="space-y-6">
              {/* BAGIAN 1 */}
              <section className="bg-white rounded-lg border p-6 space-y-4">
                <h2 className="font-semibold text-[#183153] border-b pb-3">
                  1. Informasi Pesanan
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">Nomor Pesanan</span>
                    <input
                      readOnly
                      value={modeEdit ? nomorEdit : nomorPesananBerikutnya()}
                      className="rounded border bg-gray-100 px-3 py-2 text-sm font-mono"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">ID Pengguna</span>
                    <input
                      readOnly
                      value="USR-002"
                      className="rounded border bg-gray-100 px-3 py-2 text-sm font-mono"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">ID Pelanggan</span>
                    <select
                      name="pelanggan"
                      value={form.pelanggan}
                      onChange={ubahForm}
                      required
                      className="rounded border px-3 py-2 text-sm font-mono"
                    >
                      <option value="" disabled>
                        Pilih pelanggan
                      </option>
                      {pelanggan.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.id} — {item.nama}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">
                      Nomor Purchase Order (PO)
                    </span>
                    <input
                      name="po"
                      value={form.po}
                      readOnly
                      className="rounded border bg-gray-100 px-3 py-2 text-sm font-mono"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">Tanggal Pesanan *</span>
                    <input
                      type="date"
                      name="tanggal"
                      value={form.tanggal}
                      onChange={ubahForm}
                      required
                      className="rounded border px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">Estimasi Selesai *</span>
                    <input
                      type="date"
                      name="estimasi"
                      value={form.estimasi}
                      onChange={ubahForm}
                      required
                      className="rounded border px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">Status Pesanan</span>
                    <select
                      name="status"
                      value={form.status}
                      onChange={ubahForm}
                      className="rounded border px-3 py-2 text-sm"
                    >
                      <option>Baru</option>
                      <option>Menunggu Desain</option>
                      <option>Dalam Proses</option>
                      <option>Selesai</option>
                    </select>
                  </label>
                </div>
              </section>

              {/* BAGIAN 2 */}
              <section className="bg-white rounded-lg border p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                  <h2 className="font-semibold text-[#183153]">
                    2. Rincian Produk
                  </h2>
                  <button
                    type="button"
                    onClick={tambahBarisProduk}
                    className="px-3 py-2 rounded bg-[#EBF1FF] text-[#00315D] text-sm"
                  >
                    + Tambah Baris Produk
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-[#EFF2F7]">
                      <tr>
                        <th className="p-3 text-xs">Barang (Data Barang)</th>
                        <th className="p-3 text-xs">Jumlah</th>
                        <th className="p-3 text-xs">Harga Satuan</th>
                        <th className="p-3 text-xs">Subtotal</th>
                        <th className="p-3 text-xs">Hapus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {form.produk.map((item, index) => (
                        <tr key={index}>
                          <td className="p-2 min-w-64">
                            <select
                              value={item.barang}
                              onChange={(e) =>
                                ubahProduk(index, "barang", e.target.value)
                              }
                              className={`w-full rounded border px-2 py-2 text-sm ${
                                item.barang ? "text-gray-900" : "text-gray-400"
                              }`}
                            >
                              <option value="" disabled className="text-gray-400">
                                Pilih barang
                              </option>
                              {produkTersedia.map((produk) => (
                                <option
                                  key={produk}
                                  value={produk}
                                  className="text-gray-900"
                                >
                                  {produk}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-2 min-w-24">
                            <input
                              type="number"
                              min="1"
                              value={item.jumlah}
                              placeholder="500"
                              onChange={(e) =>
                                ubahProduk(index, "jumlah", e.target.value)
                              }
                              className="w-full rounded border px-2 py-2 text-sm placeholder:text-gray-400"
                            />
                          </td>
                          <td className="p-2 min-w-36">
                            <input
                              type="number"
                              min="0"
                              value={item.harga}
                              placeholder="25000"
                              onChange={(e) =>
                                ubahProduk(index, "harga", e.target.value)
                              }
                              className="w-full rounded border px-2 py-2 text-sm placeholder:text-gray-400"
                            />
                          </td>
                          <td className="p-2 text-sm text-[#183153] whitespace-nowrap">
                            {formatRupiah(
                              Number(item.jumlah || 0) *
                                Number(item.harga || 0)
                            )}
                          </td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => hapusBarisProduk(index)}
                              className="text-red-600"
                              title="Hapus produk"
                            >
                              <span className="material-symbols-outlined">
                                delete
                              </span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* BAGIAN 3 */}
              <section className="bg-white rounded-lg border p-6 space-y-4">
                <h2 className="font-semibold text-[#183153] border-b pb-3">
                  3. Spesifikasi Pesanan
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    ["jenis", "Jenis Produk", "Contoh: Kemasan Box Makanan"],
                    ["bahan", "Bahan yang Digunakan", "Contoh: Karton Duplex 310gsm + Laminasi Doff"],
                    ["ukuran", "Ukuran", "Contoh: 20 x 15 x 8 cm"],
                    ["warna", "Warna", "Contoh: Navy & Emas (CMYK + Spot)"],
                    ["logo", "Detail Logo", "Contoh: Emboss logo PT Sinar Abadi"],
                    ["desain", "Spesifikasi Desain", "Contoh: Desain baru sesuai brand guideline"],
                  ].map(([nama, label, contoh]) => (
                    <label key={nama} className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold">{label}</span>
                      <input
                        name={nama}
                        value={form[nama]}
                        onChange={ubahForm}
                        placeholder={contoh}
                        className="rounded border px-3 py-2 text-sm placeholder:text-gray-400"
                      />
                    </label>
                  ))}

                  <label className="md:col-span-3 flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">
                      Catatan Tambahan
                    </span>
                    <textarea
                      name="catatan"
                      value={form.catatan}
                      onChange={ubahForm}
                      rows="2"
                      placeholder="Catatan khusus pengiriman atau finishing..."
                      className="rounded border px-3 py-2 text-sm"
                    />
                  </label>
                </div>
              </section>

              {/* BAGIAN 4 */}
              <section className="bg-white rounded-lg border p-6 flex flex-wrap items-center justify-between gap-5">
                <div className="flex flex-wrap gap-8">
                  <div>
                    <p className="text-xs text-gray-500">Total Jumlah Produk</p>
                    <p className="text-xl font-bold text-[#183153]">
                      {totalJumlah} Pcs
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Tagihan</p>
                    <p className="text-xl font-bold text-[#006A66]">
                      {formatRupiah(totalHarga)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTampilan("list");
                      setPesan("");
                    }}
                    className="px-4 py-2 rounded border text-sm"
                  >
                    Batal
                  </button>

                  <button
                    type="button"
                    onClick={() => simpanPesanan(null, true)}
                    className="px-4 py-2 rounded border border-[#183153] text-[#183153] text-sm"
                  >
                    Simpan sebagai Draft
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-[#183153] text-white text-sm hover:bg-[#2864A6]"
                  >
                    Simpan Pesanan
                  </button>
                </div>
              </section>
            </form>
          )}

          {/* DETAIL PESANAN */}
          {tampilan === "detail" && pesananDipilih && (
            <section className="space-y-6">
              <div className="bg-white rounded-lg border p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold font-mono text-[#183153]">
                      {pesananDipilih.nomor}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs">
                      {pesananDipilih.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    ID Pelanggan: {pesananDipilih.pelanggan} •{" "}
                    {namaPelanggan(pesananDipilih.pelanggan)} • ID Pengguna:{" "}
                    {pesananDipilih.pengguna} • PO:{" "}
                    {pesananDipilih.po || "-"} • Estimasi:{" "}
                    {formatTanggal(pesananDipilih.estimasi)}
                  </p>
                </div>

                <button
                  onClick={() => setTampilan("list")}
                  className="px-3 py-2 rounded border text-sm"
                >
                  Kembali ke Daftar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <article className="bg-white rounded-lg border p-6 space-y-2">
                  <p className="text-xs text-gray-500">
                    Status Persetujuan Desain
                  </p>
                  <p className="font-semibold text-yellow-700">
                    Menunggu Persetujuan (v1.2)
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      navigate("/persetujuan-desain", {
                        state: { nomorPesanan: pesananDipilih.nomor },
                      })
                    }
                    className="text-sm text-[#2864A6] hover:underline"
                  >
                    Buka Persetujuan Desain →
                  </button>
                </article>

                <article className="bg-white rounded-lg border p-6 space-y-2">
                  <p className="text-xs text-gray-500">Status Pembayaran</p>
                  <p className="font-semibold text-[#183153]">
                    DP Rp 6.250.000 /{" "}
                    {formatRupiah(
                      pesananDipilih.produk.reduce(
                        (sum, p) =>
                          sum +
                          Number(p.jumlah || 0) * Number(p.harga || 0),
                        0
                      )
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setTampilRiwayatPembayaran(true)}
                    className="text-sm text-[#2864A6] hover:underline"
                  >
                    Lihat Riwayat Pembayaran →
                  </button>
                </article>

                <article className="bg-white rounded-lg border p-6 space-y-2">
                  <p className="text-xs text-gray-500">Status Produksi</p>
                  <p className="font-semibold text-[#183153]">
                    {pesananDipilih.status === "Selesai"
                      ? "Produksi Selesai"
                      : "Menunggu Proses Produksi"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Produksi dimulai setelah desain disetujui.
                  </p>
                </article>
              </div>
            </section>
          )}
        </main>
      </div>
      {tampilRiwayatPembayaran && pesananDipilih && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="judul-riwayat-pembayaran"
        >
          <section className="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2
                id="judul-riwayat-pembayaran"
                className="text-lg font-bold text-[#183153]"
              >
                Riwayat Pembayaran
              </h2>
              <button
                type="button"
                onClick={() => setTampilRiwayatPembayaran(false)}
                className="rounded border px-3 py-1 text-sm"
              >
                Tutup
              </button>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm text-gray-500">
                Pesanan {pesananDipilih.nomor}
              </p>
              <div className="rounded border p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">Down Payment (DP)</p>
                    <p className="text-xs text-gray-500">
                      BYR-2026-210 • 14 Des 2026
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-700">
                      Rp 6.250.000
                    </p>
                    <p className="text-xs text-gray-500">Lunas</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default ManajemenPesanan;
