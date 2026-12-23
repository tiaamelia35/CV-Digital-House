
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Mengambil data dari localStorage tanpa menghapus data lama
const ambilData = (...keys) => {
  for (const key of keys) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(data)) return data;
    } catch {
      continue;
    }
  }
  return [];
};

// Mengambil nama barang atau bahan
const ambilNama = (item) =>
  item.nama ||
  item.namaBarang ||
  item.namaBahan ||
  item.namaProduk ||
  item.nama_item ||
  item.name ||
  "Item tanpa nama";

// Mengambil jumlah stok
const ambilStok = (item) =>
  Number(
    item.stok ??
    item.jumlahStok ??
    item.stock ??
    item.jumlah ??
    item.qty ??
    0
  );

// Mengambil status
const ambilStatus = (item) =>
  String(
    item.statusPersetujuan ||
    item.statusDesain ||
    item.status ||
    "Belum Diproses"
  ).toLowerCase();

function DashboardDesainProduksi() {
  const [pesanan, setPesanan] = useState([]);
  const [persetujuan, setPersetujuan] = useState([]);
  const [barang, setBarang] = useState([]);
  const [bahan, setBahan] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);
  const [kataKunci, setKataKunci] = useState("");
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  // Membaca data ketika dashboard dibuka
  useEffect(() => {
    const muatData = () => {
  setPesanan(ambilData("dataPesanan"));
  setPersetujuan(ambilData("dataPersetujuanDesain"));
  setBarang(ambilData("dataBarang", "barang"));
  setBahan(ambilData("dataBahan", "bahan"));
  setPelanggan(ambilData("dataPelanggan"));
};

    muatData();

    // Memperbarui data ketika kembali ke tab dashboard
    window.addEventListener("focus", muatData);
    window.addEventListener("storage", muatData);

    return () => {
      window.removeEventListener("focus", muatData);
      window.removeEventListener("storage", muatData);
    };
  }, []);

  // Mencari nama pelanggan berdasarkan ID
  const cariPelanggan = (id) => {
  const ditemukan = pelanggan.find((p) =>
    String(
      p.id ||
      p.idPelanggan ||
      p.kodePelanggan ||
      p.nomorPelanggan
    ) === String(id)
  );

  return (
    ditemukan?.instansi ||
    ditemukan?.namaInstansi ||
    ditemukan?.namaPerusahaan ||
    ditemukan?.nama ||
    ditemukan?.namaPelanggan ||
    "Pelanggan"
  );
};

const namaPelanggan = (item) => {
  const id =
    item.pelangganId ||
    item.idPelanggan ||
    item.pelanggan;

  if (typeof id === "object" && id !== null) {
    return (
      id.instansi ||
      id.namaInstansi ||
      id.nama ||
      id.namaPelanggan ||
      "Pelanggan"
    );
  }

  // Jika field pelanggan berisi ID seperti PLG-001,
  // cari nama sebenarnya di data pelanggan.
  const ditemukan = pelanggan.some((p) =>
    String(
      p.id ||
      p.idPelanggan ||
      p.kodePelanggan ||
      p.nomorPelanggan
    ) === String(id)
  );

  if (ditemukan) return cariPelanggan(id);

  return (
    item.namaPelanggan ||
    (typeof item.pelanggan === "string" &&
    !item.pelanggan.startsWith("PLG-")
      ? item.pelanggan
      : null) ||
    cariPelanggan(id)
  );
};

  // Mengambil nomor pesanan
  const nomorPesanan = (item) =>
    item.nomor ||
    item.nomorPesanan ||
    item.noPesanan ||
    "-";

const semuaAktivitas = persetujuan;

  const hitungStatus = (jenis) => {
  return semuaAktivitas.filter((item) => {
    const status = ambilStatus(item);

    if (jenis === "menunggu") {
      return (
        status.includes("menunggu") ||
        status.includes("pending")
      );
    }

    if (jenis === "disetujui") {
      return (
        status.includes("disetujui") ||
        status === "approved"
      );
    }

    if (jenis === "revisi") {
      return (
        status.includes("revisi") ||
        status.includes("ditolak") ||
        status.includes("perbaikan")
      );
    }

    return false;
  }).length;
};

  // Menentukan label status
  const labelStatus = (item) => {
    const status = ambilStatus(item);

    if (
      status.includes("menunggu") ||
      status.includes("pending")
    ) {
      return "Menunggu Persetujuan";
    }

    if (
      status.includes("revisi") ||
      status.includes("ditolak") ||
      status.includes("perbaikan")
    ) {
      return "Perlu Revisi";
    }

    if (
      status.includes("disetujui") ||
      status === "approved"
    ) {
      return "Disetujui";
    }

    return item.status || item.statusPersetujuan || "Belum Diproses";
  };

  // Warna status
  const warnaStatus = (status) => {
    if (status === "Disetujui") {
      return "bg-green-100 text-green-800";
    }

    if (status === "Perlu Revisi") {
      return "bg-red-100 text-red-800";
    }

    if (status === "Menunggu Persetujuan") {
      return "bg-amber-100 text-amber-800";
    }

    return "bg-slate-100 text-slate-700";
  };

  // Mengambil aktivitas terbaru
  const aktivitasTerbaru = [...semuaAktivitas]
    .sort((a, b) => {
      const tanggalA = new Date(
        a.tanggal || a.createdAt || a.tanggalPesanan || 0
      ).getTime();

      const tanggalB = new Date(
        b.tanggal || b.createdAt || b.tanggalPesanan || 0
      ).getTime();

      return tanggalB - tanggalA;
    })
    .filter((item) => {
      const noPesanan = nomorPesanan(item).toLowerCase();
      const nama = namaPelanggan(item).toLowerCase();

      return (
        noPesanan.includes(kataKunci.toLowerCase()) ||
        nama.includes(kataKunci.toLowerCase())
      );
    })
    .slice(0, 5);

  // Mengambil barang dan bahan yang stoknya kritis
  const stokKritis = [
    ...barang.map((item) => ({
      ...item,
      jenis: "Barang",
    })),
    ...bahan.map((item) => ({
      ...item,
      jenis: "Bahan",
    })),
  ].filter((item) => {
    const stok = ambilStok(item);
    const minimum = Number(
      item.stokMinimum ??
      item.minStok ??
      item.minimumStok ??
      10
    );

    return stok <= minimum;
  });

  const kartuStatistik = [
    {
      judul: "Total Pesanan Desain",
      angka: pesanan.length,
      ikon: "palette",
      warna: "bg-[#D5E3FF] text-[#183153]",
      teks: "text-[#183153]",
    },
    {
      judul: "Menunggu Persetujuan",
      angka: hitungStatus("menunggu"),
      ikon: "hourglass_top",
      warna: "bg-amber-100 text-amber-800",
      teks: "text-amber-700",
    },
    {
      judul: "Desain Disetujui",
      angka: hitungStatus("disetujui"),
      ikon: "check_circle",
      warna: "bg-green-100 text-green-800",
      teks: "text-green-700",
    },
    {
      judul: "Desain Perlu Revisi",
      angka: hitungStatus("revisi"),
      ikon: "edit_note",
      warna: "bg-red-100 text-red-800",
      teks: "text-red-700",
    },
    {
      judul: "Jumlah Barang",
      angka: barang.length,
      ikon: "inventory_2",
      warna: "bg-blue-100 text-blue-800",
      teks: "text-blue-700",
    },
    {
      judul: "Jumlah Bahan",
      angka: bahan.length,
      ikon: "layers",
      warna: "bg-teal-100 text-teal-800",
      teks: "text-teal-700",
    },
  ];

  const menu = [
    {
      nama: "Dashboard",
      ikon: "dashboard",
      link: "/dashboard-desain-produksi",
    },
    {
      nama: "Persetujuan Desain",
      ikon: "palette",
      link: "/persetujuan-desain",
    },
    {
      nama: "Data Barang",
      ikon: "inventory_2",
      link: "/barang",
    },
    {
      nama: "Data Bahan",
      ikon: "layers",
      link: "/bahan",
    },
    {
      nama: "Penerimaan Barang",
      ikon: "local_shipping",
      link: "/penerimaan-barang",
    },
  ];

  const Sidebar = () => (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-[#183153] text-white">
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">

        <div>
          <p className="text-sm font-semibold">CV Digital House</p>
          <p className="text-xs text-[#D5E3FF]">
            Desain & Produksi
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 p-4">
        {menu.map((item) => (
          <Link
            key={item.nama}
            to={item.link}
            onClick={() => setMenuTerbuka(false)}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition-colors ${
              item.nama === "Dashboard"
                ? "bg-[#2864A6] text-white"
                : "text-[#D5E3FF] hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-xl">
              {item.ikon}
            </span>
            {item.nama}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          to="/"
          className="flex items-center gap-3 rounded px-3 py-2 text-sm text-[#D5E3FF] transition-colors hover:bg-white/10 hover:text-white"
        >
          <span className="material-symbols-outlined text-lg">
            logout
          </span>
          Keluar
        </Link>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-[#0B1C30]">

      {/* Sidebar Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Sidebar Mobile */}
      {menuTerbuka && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMenuTerbuka(false)}
          />
          <div className="relative z-10">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#D3DCE8] bg-white px-4 sm:px-6">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuTerbuka(true)}
              className="rounded p-2 text-[#38485D] hover:bg-[#EFF2F7] lg:hidden"
              aria-label="Buka menu"
            >
              <span className="material-symbols-outlined text-2xl">
                menu
              </span>
            </button>

            <h1 className="text-base font-semibold text-[#183153] sm:text-lg">
              Dashboard Desain & Produksi
            </h1>
          </div>

          <div className="flex items-center gap-3">

            <div className="relative hidden w-72 md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#68788F]">
                search
              </span>

              <input
                type="search"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari desain atau pesanan..."
                className="w-full rounded border border-[#D3DCE8] bg-[#F5F7FA] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#2864A6] focus:ring-1 focus:ring-[#2864A6]"
              />
            </div>

            <button
              type="button"
              aria-label="Notifikasi"
              className="relative rounded p-2 text-[#38485D] hover:bg-[#EFF2F7]"
            >
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#16A6A1]" />
            </button>

            <div className="flex items-center gap-2 border-l border-[#D3DCE8] pl-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#006A66] text-xs font-semibold text-white">
                DL
              </div>

              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-[#0B1C30]">
                  Dewi Lestari
                </p>
                <p className="text-xs text-[#38485D]">
                  Desain & Produksi
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Konten Dashboard */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">

          {/* Breadcrumb dan Tombol */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#38485D]">
              <span>Beranda</span>
              <span className="material-symbols-outlined text-base">
                chevron_right
              </span>
              <span className="font-semibold text-[#183153]">
                Dashboard Desain & Produksi
              </span>
            </div>

            <Link
              to="/penerimaan-barang"
              className="inline-flex items-center gap-2 rounded bg-[#183153] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2864A6]"
            >
              <span className="material-symbols-outlined text-lg">
                local_shipping
              </span>
              Penerimaan Barang
            </Link>
          </div>

          {/* Statistik */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kartuStatistik.map((item) => (
              <article
                key={item.judul}
                className="flex items-center justify-between rounded-lg border border-[#D3DCE8] bg-white p-6 shadow-sm"
              >
                <div>
                  <p className="text-xs font-medium text-[#38485D]">
                    {item.judul}
                  </p>
                  <p className={`mt-1 text-3xl font-bold tabular-nums ${item.teks}`}>
                    {item.angka}
                  </p>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded ${item.warna}`}>
                  <span className="material-symbols-outlined text-[22px]">
                    {item.ikon}
                  </span>
                </div>
              </article>
            ))}
          </section>

          {/* Ringkasan Stok dan Aktivitas */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">

            {/* Stok Kritis */}
            <div className="flex flex-col gap-4 rounded-lg border border-[#D3DCE8] bg-white p-6 shadow-sm lg:col-span-5">
              <header className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[#183153]">
                    Ringkasan Persediaan Kritis
                  </h2>
                  <p className="mt-1 text-xs text-[#38485D]">
                    Barang dan bahan yang perlu pengadaan ulang
                  </p>
                </div>

                <Link
                  to="/bahan"
                  className="text-xs font-semibold text-[#2864A6] hover:underline"
                >
                  Kelola
                </Link>
              </header>

              <div className="flex flex-col gap-3">
                {stokKritis.length > 0 ? (
                  stokKritis.slice(0, 5).map((item, index) => {
                    const stok = ambilStok(item);
                    const minimum = Number(
                      item.stokMinimum ??
                      item.minStok ??
                      item.minimumStok ??
                      10
                    );

                    return (
                      <div
                        key={item.id || index}
                        className="flex items-center justify-between gap-3 rounded border border-[#D3DCE8] p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#0B1C30]">
                            {ambilNama(item)}
                          </p>
                          <p className="mt-1 text-xs text-[#38485D]">
                            {item.jenis} • Sisa {stok} {item.satuan || "Unit"}
                          </p>
                        </div>

                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                          stok <= minimum / 2
                            ? "bg-red-100 text-red-800"
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {stok <= minimum / 2
                            ? "Persediaan Menipis"
                            : "Perlu Pengisian Ulang"}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded border border-dashed border-[#D3DCE8] p-6 text-center">
                    <span className="material-symbols-outlined text-3xl text-[#68788F]">
                      inventory
                    </span>
                    <p className="mt-2 text-sm font-medium text-[#38485D]">
                      Belum ada persediaan kritis
                    </p>
                    <p className="mt-1 text-xs text-[#68788F]">
                      Data persediaan barang dan bahan akan muncul di sini.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Aktivitas Desain */}
            <div className="overflow-hidden rounded-lg border border-[#D3DCE8] bg-white shadow-sm lg:col-span-7">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D3DCE8] p-6">
                <div>
                  <h2 className="text-base font-semibold text-[#183153]">
                    Aktivitas Desain Terbaru
                  </h2>
                  <p className="mt-1 text-xs text-[#38485D]">
                    Pembaruan status persetujuan desain produksi
                  </p>
                </div>

                <Link
                  to="/persetujuan-desain"
                  className="text-xs font-semibold text-[#2864A6] hover:underline"
                >
                  Lihat Semua
                </Link>
              </header>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="border-b border-[#D3DCE8] bg-[#EFF2F7]">
                    <tr>
                      <th className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#38485D]">
                        ID Persetujuan
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#38485D]">
                        No. Pesanan
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#38485D]">
                        Pelanggan
                      </th>
                      <th className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#38485D]">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#D3DCE8]">
                    {aktivitasTerbaru.length > 0 ? (
                      aktivitasTerbaru.map((item, index) => {
                        const status = labelStatus(item);
                        const namaPelangganItem = namaPelanggan(item);

                        return (
                          <tr
                            key={item.id || item.nomor || index}
                            className="transition-colors hover:bg-[#F5F7FA]"
                          >
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#183153]">
                              {item.idPersetujuan ||
                                item.nomorPersetujuan ||
                                item.id ||
                                "-"}
                            </td>

                            <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#0B1C30]">
                              {nomorPesanan(item)}
                            </td>

                            <td className="whitespace-nowrap px-4 py-3 text-sm text-[#0B1C30]">
                              {namaPelangganItem}
                            </td>

                            <td className="whitespace-nowrap px-4 py-3">
                              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${warnaStatus(status)}`}>
                                {status}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-4 py-10 text-center text-sm text-[#68788F]"
                        >
                          Belum ada aktivitas desain.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default DashboardDesainProduksi;
