
import { useState } from "react";
import { Link } from "react-router-dom";

const dataAwal = [
  {
    id: "PLG-001",
    nama: "Hendra Wijaya",
    telepon: "0812-3456-7890",
    kategori: "Perusahaan",
    instansi: "PT Sinar Abadi",
    alamat: "Jl. Dharmahusada No. 45",
    kota: "Surabaya",
    kecamatan: "Gubeng",
  },
  {
    id: "PLG-002",
    nama: "Ratna Sari",
    telepon: "0813-9876-5432",
    kategori: "Instansi Pemerintah",
    instansi: "Dinas Pendidikan Kota",
    alamat: "Jl. Jagir Wonokromo No. 354",
    kota: "Surabaya",
    kecamatan: "Genteng",
  },
  {
    id: "PLG-003",
    nama: "Dimas Prakoso",
    telepon: "0856-1122-3344",
    kategori: "UMKM / Toko",
    instansi: "Kopi Kenangan Senja",
    alamat: "Jl. Raya Tropodo No. 18",
    kota: "Sidoarjo",
    kecamatan: "Waru",
  },
  {
    id: "PLG-004",
    nama: "Nadia Kusuma",
    telepon: "0811-7788-9900",
    kategori: "Perusahaan",
    instansi: "CV Karya Nusantara",
    alamat: "Jl. Dr. Wahidin SH No. 112",
    kota: "Gresik",
    kecamatan: "Kebomas",
  },
];

const formKosong = {
  nama: "",
  telepon: "",
  kategori: "Perusahaan",
  instansi: "",
  alamat: "",
  kota: "",
  kecamatan: "",
};

function DataPelanggan() {
  const [pelanggan, setPelanggan] = useState(() => {
  const dataTersimpan = localStorage.getItem("dataPelanggan");

  if (dataTersimpan) {
    return JSON.parse(dataTersimpan);
  }

  localStorage.setItem("dataPelanggan", JSON.stringify(dataAwal));
  return dataAwal;
});
  const [tampilan, setTampilan] = useState("list");
  const [kataKunci, setKataKunci] = useState("");
  const [kategori, setKategori] = useState("");
  const [pelangganDipilih, setPelangganDipilih] = useState(dataAwal[0]);
  const [form, setForm] = useState(formKosong);
  const [modeEdit, setModeEdit] = useState(false);
  const [idEdit, setIdEdit] = useState(null);
  const [idHapus, setIdHapus] = useState(null);
  const [pesan, setPesan] = useState("");
  const [kosong, setKosong] = useState(false);

  const hasilFilter = pelanggan.filter((item) => {
    const cocokKataKunci =
      item.nama.toLowerCase().includes(kataKunci.toLowerCase()) ||
      item.id.toLowerCase().includes(kataKunci.toLowerCase());

    const cocokKategori = kategori === "" || item.kategori === kategori;

    return cocokKataKunci && cocokKategori;
  });

  function bukaForm(item = null) {
    if (item) {
      setForm({
        nama: item.nama,
        telepon: item.telepon,
        kategori: item.kategori,
        instansi: item.instansi,
        alamat: item.alamat,
        kota: item.kota,
        kecamatan: item.kecamatan,
      });
      setModeEdit(true);
      setIdEdit(item.id);
    } else {
      setForm(formKosong);
      setModeEdit(false);
      setIdEdit(null);
    }

    setTampilan("form");
  }

  function ubahForm(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function simpanPelanggan(e) {
  e.preventDefault();

  let dataBaru;

  if (modeEdit) {
    dataBaru = pelanggan.map((item) =>
      item.id === idEdit ? { ...item, ...form } : item
    );

    setPesan("Data pelanggan berhasil diperbarui.");
  } else {
    const nomorTerakhir = Math.max(
      0,
      ...pelanggan.map((item) => Number(item.id.split("-")[1]) || 0)
    );

    const nomorBaru = "PLG-" + String(nomorTerakhir + 1).padStart(3, "0");

    dataBaru = [...pelanggan, { ...form, id: nomorBaru }];

    setPesan("Data pelanggan berhasil ditambahkan.");
  }

  setPelanggan(dataBaru);
  localStorage.setItem("dataPelanggan", JSON.stringify(dataBaru));
  setTampilan("list");
}

  function hapusPelanggan() {
  const dataBaru = pelanggan.filter((item) => item.id !== idHapus);

  setPelanggan(dataBaru);
  localStorage.setItem("dataPelanggan", JSON.stringify(dataBaru));

  setIdHapus(null);
  setPesan("Data pelanggan berhasil dihapus.");
}

  const riwayatPesanan = [
    {
      nomor: "ORD-2026-0142",
      tanggal: "14 Des 2026",
      total: "Rp 12.500.000",
      status: "Menunggu Desain",
    },
    {
      nomor: "ORD-2026-0118",
      tanggal: "28 Nov 2026",
      total: "Rp 9.400.000",
      status: "Selesai",
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-[#183153] text-white">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Marketing</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/dashboard-marketing"
            className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10"
          >
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>

          <Link
            to="/pelanggan"
            className="flex items-center gap-3 px-3 py-3 rounded bg-[#2864A6] text-white"
          >
            <span className="material-symbols-outlined">groups</span>
            Data Pelanggan
          </Link>

          <Link
  to="/pesanan"
  className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10"
>
  <span className="material-symbols-outlined">receipt_long</span>
  Mengelola Pesanan
</Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-blue-100 hover:bg-white/10 rounded">
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-lg font-semibold text-[#183153]">
            Mengelola Data Pelanggan
          </h1>

          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#38485D]">
              notifications
            </span>
            <div className="w-9 h-9 rounded-full bg-[#2864A6] text-white flex items-center justify-center text-sm font-semibold">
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
            <div className="text-sm text-gray-500">
              <Link to="/dashboard-marketing" className="hover:text-[#183153]">
                Dashboard
              </Link>
              <span className="mx-2">›</span>
              <span className="font-semibold text-[#183153]">Data Pelanggan</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setTampilan("list")}
                className="px-3 py-2 border rounded bg-white text-sm"
              >
                Daftar Pelanggan
              </button>

              <button
                onClick={() => {
                  setPelangganDipilih(pelanggan[0] || null);
                  setTampilan("detail");
                }}
                disabled={pelanggan.length === 0}
                className="px-3 py-2 border rounded bg-white text-sm disabled:opacity-50"
              >
                Detail Pelanggan
              </button>

              <button
                onClick={() => setKosong(!kosong)}
                className="px-3 py-2 border rounded bg-white text-sm"
              >
                State Kosong
              </button>

              <Link
  to="/tambah-pelanggan"
  className="px-4 py-2 rounded bg-[#183153] text-white text-sm hover:bg-[#2864A6]"
>
  + Tambah Pelanggan
</Link>
            </div>
          </div>

          {/* NOTIFIKASI */}
          {pesan && (
            <div className="flex justify-between items-center bg-green-50 border border-green-300 text-green-800 rounded p-4 text-sm">
              <span>✓ {pesan}</span>
              <button onClick={() => setPesan("")}>✕</button>
            </div>
          )}

          {/* HALAMAN DAFTAR */}
          {tampilan === "list" && (
            <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm overflow-hidden">
              <div className="p-4 border-b flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  <input
                    type="search"
                    value={kataKunci}
                    onChange={(e) => setKataKunci(e.target.value)}
                    placeholder="Cari nama atau ID pelanggan..."
                    className="border rounded px-3 py-2 text-sm w-64"
                  />

                  <select
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="border rounded px-3 py-2 text-sm"
                  >
                    <option value="">Semua Kategori</option>
                    <option>Perusahaan</option>
                    <option>Instansi Pemerintah</option>
                    <option>UMKM / Toko</option>
                    <option>Perorangan</option>
                  </select>
                </div>

                <span className="text-sm text-gray-500">
                  Menampilkan {hasilFilter.length} pelanggan
                </span>
              </div>

              {!kosong && hasilFilter.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#EFF2F7] text-gray-600">
                      <tr>
                        {["ID Pelanggan", "Nama Pelanggan", "Nomor Telepon", "Kategori", "Nama Instansi", "Alamat", "Kota", "Kecamatan", "Aksi"].map((judul) => (
                          <th key={judul} className="px-3 py-3 whitespace-nowrap">{judul}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y">
                      {hasilFilter.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-3 py-4 font-mono text-[#183153]">{item.id}</td>
                          <td className="px-3 py-4 font-medium">{item.nama}</td>
                          <td className="px-3 py-4 whitespace-nowrap">{item.telepon}</td>
                          <td className="px-3 py-4 whitespace-nowrap">{item.kategori}</td>
                          <td className="px-3 py-4">{item.instansi || "-"}</td>
                          <td className="px-3 py-4 whitespace-nowrap">{item.alamat}</td>
                          <td className="px-3 py-4">{item.kota}</td>
                          <td className="px-3 py-4">{item.kecamatan}</td>
                          <td className="px-3 py-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setPelangganDipilih(item);
                                  setTampilan("detail");
                                }}
                                className="text-blue-600 hover:underline"
                              >
                                Detail
                              </button>
                              <button
                                onClick={() => bukaForm(item)}
                                className="text-[#183153] hover:underline"
                              >
                                Ubah
                              </button>
                              <button
                                onClick={() => setIdHapus(item.id)}
                                className="text-red-600 hover:underline"
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <span className="material-symbols-outlined text-4xl text-gray-400">
                    search_off
                  </span>
                  <h3 className="font-semibold text-[#183153] mt-2">
                    Data tidak ditemukan.
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Belum ada data pelanggan yang sesuai dengan pencarian atau filter.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* HALAMAN FORM */}
          {tampilan === "form" && (
            <section className="bg-white rounded-lg border p-6 space-y-6">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-[#183153]">
                    {modeEdit ? "Ubah Data Pelanggan" : "Tambah Pelanggan"}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Lengkapi identitas pelanggan.
                  </p>
                </div>
                <button onClick={() => setTampilan("list")} className="text-sm border rounded px-3 py-2">
                  Kembali ke Daftar
                </button>
              </div>

              <form onSubmit={simpanPelanggan} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ["nama", "Nama Pelanggan", "text"],
                  ["telepon", "Nomor Telepon", "tel"],
                  ["instansi", "Nama Instansi", "text"],
                  ["kota", "Kota", "text"],
                  ["kecamatan", "Kecamatan", "text"],
                ].map(([nama, label, tipe]) => (
                  <label key={nama} className="flex flex-col gap-2">
                    <span className="text-sm font-medium">{label}{nama !== "instansi" ? " *" : ""}</span>
                    <input
                      name={nama}
                      type={tipe}
                      value={form[nama]}
                      onChange={ubahForm}
                      required={nama !== "instansi"}
                      className="border rounded px-3 py-2 text-sm"
                      placeholder={`Masukkan ${label.toLowerCase()}`}
                    />
                  </label>
                ))}

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Kategori Pelanggan *</span>
                  <select
                    name="kategori"
                    value={form.kategori}
                    onChange={ubahForm}
                    className="border rounded px-3 py-2 text-sm"
                  >
                    <option>Perusahaan</option>
                    <option>Instansi Pemerintah</option>
                    <option>UMKM / Toko</option>
                    <option>Perorangan</option>
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-2">
                  <span className="text-sm font-medium">Alamat Lengkap *</span>
                  <textarea
                    name="alamat"
                    value={form.alamat}
                    onChange={ubahForm}
                    required
                    rows="3"
                    className="border rounded px-3 py-2 text-sm"
                  />
                </label>

                <div className="md:col-span-2 flex justify-end gap-3 border-t pt-4">
                  <button
                    type="button"
                    onClick={() => setTampilan("list")}
                    className="border rounded px-4 py-2 text-sm"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="bg-[#183153] text-white rounded px-4 py-2 text-sm"
                  >
                    Simpan Pelanggan
                  </button>
                </div>
              </form>
            </section>
          )}

          {/* HALAMAN DETAIL */}
          {tampilan === "detail" && pelangganDipilih && (
            <section className="space-y-6">
              <div className="bg-white rounded-lg border p-6 space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-3 border-b pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-[#183153]">
                      {pelangganDipilih.nama}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {pelangganDipilih.id} • {pelangganDipilih.instansi}
                    </p>
                    <span className="inline-block mt-2 bg-blue-50 text-blue-800 rounded-full px-3 py-1 text-xs">
                      {pelangganDipilih.kategori}
                    </span>
                  </div>

                  <button onClick={() => setTampilan("list")} className="border rounded px-3 py-2 text-sm">
                    Kembali
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                  <div>
                    <p className="text-gray-500">Nomor Telepon</p>
                    <p className="font-medium">{pelangganDipilih.telepon}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Kota & Kecamatan</p>
                    <p className="font-medium">
                      {pelangganDipilih.kecamatan}, {pelangganDipilih.kota}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Alamat Lengkap</p>
                    <p className="font-medium">
                      {pelangganDipilih.alamat}, {pelangganDipilih.kecamatan}, {pelangganDipilih.kota}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border overflow-hidden">
                <div className="p-5 border-b">
                  <h3 className="font-semibold text-[#183153]">Riwayat Pesanan Terkait</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#EFF2F7]">
                      <tr>
                        <th className="p-4">Nomor Pesanan</th>
                        <th className="p-4">Tanggal</th>
                        <th className="p-4">Total Tagihan</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {pelangganDipilih.id === "PLG-001" ? (
                        riwayatPesanan.map((pesanan) => (
                          <tr key={pesanan.nomor}>
                            <td className="p-4 font-mono text-[#183153]">{pesanan.nomor}</td>
                            <td className="p-4">{pesanan.tanggal}</td>
                            <td className="p-4">{pesanan.total}</td>
                            <td className="p-4">{pesanan.status}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="p-5 text-center text-gray-500">
                            Belum ada riwayat pesanan untuk pelanggan ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* MODAL HAPUS */}
      {idHapus && (
        <div className="fixed inset-0 z-50 bg-[#183153]/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-red-600 text-3xl">warning</span>
              <h2 className="text-lg font-semibold">Hapus Data Pelanggan</h2>
            </div>
            <p className="text-sm text-gray-600">
              Apakah Anda yakin ingin menghapus data pelanggan ini?
            </p>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setIdHapus(null)} className="border rounded px-4 py-2 text-sm">
                Batal
              </button>
              <button onClick={hapusPelanggan} className="bg-red-600 text-white rounded px-4 py-2 text-sm">
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataPelanggan;
