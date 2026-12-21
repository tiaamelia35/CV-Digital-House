
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Daftar tahapan persetujuan desain
const namaTahapan = [
  "Spesifikasi Pesanan",
  "Referensi Desain",
  "Pemeriksaan Pelanggan",
  "Hasil Persetujuan",
  "Disetujui / Revisi",
];

// Membaca data dari localStorage
const ambilData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

// Menyimpan data ke localStorage
const simpanData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Mengambil nomor pesanan
const nomorPesanan = (item) =>
  item.nomor || item.nomorPesanan || item.noPesanan || "-";

// Mengambil ID pelanggan dari pesanan
const idPelangganPesanan = (item) =>
  item.pelangganId || item.idPelanggan || item.pelanggan || "";

// Membuat progres awal untuk pesanan baru
const buatProgresAwal = (nomor) => ({
  nomorPesanan: nomor,
  tahapAktif: 1,
  status: "Belum Dimulai",
  tahapan: namaTahapan.map((nama, index) => ({
    nama,
    status: index === 4 ? "Belum Diputuskan" : "Belum Dimulai",
  })),
});

// Membaca data progres
const ambilProgres = () => {
  return ambilData("progresPersetujuanDesain");
};

// Menyimpan data progres
const simpanProgres = (data) => {
  simpanData("progresPersetujuanDesain", data);
};

// Membuat progres awal berdasarkan riwayat persetujuan yang sudah ada

const buatProgresDariPersetujuan = (nomor, persetujuan) => {
  const dataPersetujuan = persetujuan.find(
    (item) => item.nomorPesanan === nomor
  );

  const progresBaru = buatProgresAwal(nomor);

  if (!dataPersetujuan) {
    return progresBaru;
  }

  const statusPersetujuan = dataPersetujuan.statusPersetujuan;

  if (statusPersetujuan === "Disetujui") {
    progresBaru.tahapAktif = 5;
    progresBaru.status = "Disetujui";

    progresBaru.tahapan = progresBaru.tahapan.map((item) => ({
      ...item,
      status: "Selesai",
    }));
  } else if (statusPersetujuan === "Perlu Revisi") {
    progresBaru.tahapAktif = 2;
    progresBaru.status = "Perlu Revisi";

    progresBaru.tahapan[0].status = "Selesai";
    progresBaru.tahapan[1].status = "Sedang Berjalan";
    progresBaru.tahapan[4].status = "Perlu Revisi";
  } else if (statusPersetujuan === "Menunggu Persetujuan") {
    progresBaru.tahapAktif = 4;
    progresBaru.status = "Sedang Berjalan";

    progresBaru.tahapan[0].status = "Selesai";
    progresBaru.tahapan[1].status = "Selesai";
    progresBaru.tahapan[2].status = "Selesai";
    progresBaru.tahapan[3].status = "Sedang Berjalan";
  }

  return progresBaru;
};

// Sinkronkan tahap aktif dengan status tahapan agar daftar tidak
// menampilkan tahap lama setelah proses diperbarui.
const sinkronkanTahapAktif = (progres) => {
  if (!progres || !Array.isArray(progres.tahapan)) return progres;

  if (progres.status === "Disetujui") {
    progres.tahapAktif = 5;
    return progres;
  }

  if (progres.status === "Perlu Revisi") {
    progres.tahapAktif = 2;
    return progres;
  }

  const tahapBerjalan = progres.tahapan.findIndex(
    (tahap) => tahap.status === "Sedang Berjalan"
  );

  if (tahapBerjalan !== -1) {
    progres.tahapAktif = tahapBerjalan + 1;
  } else {
    const tahapSelesai = progres.tahapan.reduce(
      (terakhir, tahap, index) =>
        tahap.status === "Selesai" ? index + 1 : terakhir,
      0
    );

    if (tahapSelesai > 0 && tahapSelesai < 5) {
      progres.tahapAktif = tahapSelesai + 1;
    }
  }

  return progres;
};

// Komponen utama
function PersetujuanDesain() {
  const navigate = useNavigate();

  const [pesanan, setPesanan] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);
  const [persetujuan, setPersetujuan] = useState([]);
  const [progres, setProgres] = useState([]);

  const [kataKunci, setKataKunci] = useState("");

  // Membaca data dan menyiapkan progres setiap pesanan
  
useEffect(() => {
  const dataPesanan = ambilData("dataPesanan");
  const dataPelanggan = ambilData("dataPelanggan");

  let dataPersetujuan = localStorage.getItem(
    "dataPersetujuanDesain"
  );

  const dataContoh = [
    {
      idPersetujuan: "DSN-2026-091",
      nomorPesanan: "ORD-2026-0142",
      idPengguna: "USR-003",
      fileDesain: "Mockup_Box_v1.2.pdf",
      tanggalDesain: "2026-12-14",
      versiDesain: "v1.2",
      statusPersetujuan: "Menunggu Persetujuan",
      catatan: "Periksa warna navy dan posisi logo",
    },
    {
      idPersetujuan: "DSN-2026-090",
      nomorPesanan: "ORD-2026-0141",
      idPengguna: "USR-003",
      fileDesain: "PaperBag_Final_v2.0.pdf",
      tanggalDesain: "2026-12-13",
      versiDesain: "v2.0",
      statusPersetujuan: "Disetujui",
      catatan: "ACC, siap cetak",
    },
  ];

  if (dataPersetujuan === null) {
    simpanData("dataPersetujuanDesain", dataContoh);
    dataPersetujuan = JSON.stringify(dataContoh);
  }

  let dataPersetujuanParsed = [];

  try {
    const hasil = JSON.parse(dataPersetujuan || "[]");
    dataPersetujuanParsed = Array.isArray(hasil) ? hasil : [];
  } catch {
    dataPersetujuanParsed = [];
  }

  // Ambil progres yang sudah tersimpan.
  let dataProgres = ambilProgres();

  // Buat progres untuk pesanan yang belum memilikinya.
  dataPesanan.forEach((item) => {
    const nomor = nomorPesanan(item);

    const sudahAda = dataProgres.some(
      (data) => data.nomorPesanan === nomor
    );

    if (!sudahAda && nomor !== "-") {
      dataProgres.push(
        buatProgresDariPersetujuan(
          nomor,
          dataPersetujuanParsed
        )
      );
    }
  });

  dataProgres = dataProgres.map(sinkronkanTahapAktif);

  // Simpan seluruh progres tanpa menghapus data sebelumnya.
  simpanProgres(dataProgres);

  setPesanan(dataPesanan);
  setPelanggan(dataPelanggan);
  setPersetujuan(dataPersetujuanParsed);
  setProgres(dataProgres);
}, []);

  // Mencari pelanggan berdasarkan ID
  const cariPelanggan = (id) => {
    const ditemukan = pelanggan.find(
      (item) =>
        String(
          item.id ||
          item.idPelanggan ||
          item.kodePelanggan
        ) === String(id)
    );

    return (
      ditemukan?.instansi ||
      ditemukan?.namaInstansi ||
      ditemukan?.namaPerusahaan ||
      ditemukan?.nama ||
      "Pelanggan"
    );
  };

  // Mencari nama pelanggan dari data persetujuan
  const namaPelanggan = (item) => {
    const pesananTerkait = pesanan.find(
      (data) => nomorPesanan(data) === item.nomorPesanan
    );

    const id =
      item.pelangganId ||
      idPelangganPesanan(pesananTerkait || {});

    return item.namaPelanggan || cariPelanggan(id);
  };

  // Mengambil progres berdasarkan nomor pesanan
  const cariProgres = (nomor) => {
    return (
      progres.find((item) => item.nomorPesanan === nomor) ||
      buatProgresAwal(nomor)
    );
  };

  // Menentukan warna status progres
  const warnaProgres = (status) => {
    if (status === "Disetujui" || status === "Selesai") {
      return "bg-green-100 text-green-800";
    }

    if (status === "Sedang Berjalan") {
      return "bg-blue-100 text-blue-800";
    }

    if (status === "Perlu Revisi") {
      return "bg-red-100 text-red-800";
    }

    return "bg-slate-100 text-slate-600";
  };

  // Menentukan halaman sesuai tahap aktif
  

const lanjutkanPesanan = (item) => {
  const nomor = nomorPesanan(item);
  const dataProgres = ambilProgres();

  let index = dataProgres.findIndex(
    (data) => data.nomorPesanan === nomor
  );

  // Buat progres jika belum tersedia.
  if (index === -1) {
    dataProgres.push(buatProgresAwal(nomor));
    index = dataProgres.length - 1;
  }

  const dataTahap = dataProgres[index];

  // Pastikan data tahapan tersedia.
  if (!Array.isArray(dataTahap.tahapan)) {
    dataTahap.tahapan = buatProgresAwal(nomor).tahapan;
  }

  // Jika pesanan perlu revisi, pengerjaan kembali ke tahap 2.
  if (dataTahap.status === "Perlu Revisi") {
    dataTahap.tahapAktif = 2;
    dataTahap.tahapan[1].status = "Sedang Berjalan";
  }

  // Jika pesanan belum dimulai, mulai dari tahap 1.
  if (
    dataTahap.status === "Belum Dimulai" ||
    !dataTahap.tahapAktif
  ) {
    dataTahap.tahapAktif = 1;
    dataTahap.status = "Sedang Berjalan";
    dataTahap.tahapan[0].status = "Sedang Berjalan";
  }

  // Simpan progres.
  simpanProgres(dataProgres);
  setProgres([...dataProgres]);

  // Tentukan halaman berdasarkan tahap aktif.
  const halamanTahap = {
    1: "/spesifikasi-pesanan",
    2: "/referensi-desain",
    3: "/pemeriksaan-pelanggan",
    4: "/hasil-persetujuan",
    5: "/disetujui-revisi",
  };

  const halaman =
    halamanTahap[dataTahap.tahapAktif] ||
    "/spesifikasi-pesanan";

  navigate(
    `${halaman}?pesanan=${encodeURIComponent(nomor)}`
  );
};



  // Warna status persetujuan
  const statusWarna = (status) => {
    if (status === "Disetujui") {
      return "bg-green-100 text-green-800";
    }

    if (status === "Perlu Revisi") {
      return "bg-red-100 text-red-800";
    }

    return "bg-amber-100 text-amber-800";
  };

  // Pencarian riwayat persetujuan
  const aktivitasTerbaru = [...persetujuan]
    .filter((item) => {
      const nomor = item.nomorPesanan?.toLowerCase() || "";
      const nama = namaPelanggan(item).toLowerCase();

      return (
        nomor.includes(kataKunci.toLowerCase()) ||
        nama.includes(kataKunci.toLowerCase())
      );
    })
    .sort(
      (a, b) =>
        new Date(b.tanggalDesain || 0) -
        new Date(a.tanggalDesain || 0)
    );

  // Pencarian daftar pesanan
  const daftarPesanan = pesanan.filter((item) => {
    const nomor = nomorPesanan(item).toLowerCase();
    const nama = cariPelanggan(
      idPelangganPesanan(item)
    ).toLowerCase();

    return (
      nomor.includes(kataKunci.toLowerCase()) ||
      nama.includes(kataKunci.toLowerCase())
    );
  });

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-[#0B1C30]">

      {/* SIDEBAR */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#183153] text-white lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">

          <div>
            <p className="text-sm font-semibold">
              CV Digital House
            </p>
            <p className="text-xs text-[#D5E3FF]">
              Desain & Produksi
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {[
            ["dashboard", "Dashboard", "/dashboard-desain-produksi"],
            ["palette", "Persetujuan Desain", "/persetujuan-desain"],
            ["inventory_2", "Data Barang", "/barang"],
            ["layers", "Data Bahan", "/bahan"],
            ["local_shipping", "Penerimaan Barang", "/penerimaan-barang"],
          ].map(([ikon, nama, link]) => (
            <Link
              key={nama}
              to={link}
              className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium ${
                nama === "Persetujuan Desain"
                  ? "bg-[#2864A6] text-white"
                  : "text-[#D5E3FF] hover:bg-white/10"
              }`}
            >
              <span className="material-symbols-outlined text-xl">
                {ikon}
              </span>
              {nama}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded px-3 py-2 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">
              logout
            </span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="flex min-w-0 flex-1 flex-col">

        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#D3DCE8] bg-white px-6">
          <h1 className="text-lg font-semibold text-[#183153]">
            Mengelola Persetujuan Desain
          </h1>

          <div className="flex items-center gap-2 border-l border-[#D3DCE8] pl-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#006A66] text-xs font-semibold text-white">
              DL
            </div>

            <div className="hidden sm:block">
              <p className="text-xs font-semibold">
                Dewi Lestari
              </p>
              <p className="text-xs text-[#38485D]">
                Desain & Produksi
              </p>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">

          {/* BREADCRUMB */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#38485D]">
              <Link to="/dashboard-desain-produksi">
                Dashboard
              </Link>

              <span className="material-symbols-outlined text-base">
                chevron_right
              </span>

              <span className="font-semibold text-[#183153]">
                Persetujuan Desain
              </span>
            </div>
          </div>

          {/* ALUR PERSETUJUAN */}
          <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">
            <p className="mb-3 text-xs font-semibold text-[#38485D]">
              Alur Persetujuan Desain Produksi
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
              {namaTahapan.map((item, index) => (
                <div
                  key={item}
                  className="rounded bg-[#EFF2F7] p-2.5 text-center text-xs font-semibold text-[#38485D]"
                >
                  {index + 1}. {item}
                </div>
              ))}
            </div>
          </section>

          {/* DAFTAR PROGRES PESANAN */}
          <section className="overflow-hidden rounded-lg border border-[#D3DCE8] bg-white shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D3DCE8] p-5">
              <div>
                    <h2 className="font-semibold text-[#183153]">
                    Progres Persetujuan Desain
                    </h2>

                <p className="mt-1 text-xs text-[#68788F]">
                  Pantau tahapan pengerjaan setiap pesanan dari Marketing.
                </p>
              </div>

              <input
                type="search"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari pesanan atau pelanggan..."
                className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm sm:w-64"
              />
            </div>

            <div className="space-y-3 p-5">
              {daftarPesanan.length > 0 ? (
                daftarPesanan.map((item) => {
                  const nomor = nomorPesanan(item);
                  const dataTahap = cariProgres(nomor);

                  const jumlahSelesai = dataTahap.tahapan.filter(
                    (tahap) =>
                      tahap.status === "Selesai" ||
                      tahap.status === "Disetujui"
                  ).length;

                  const statusTampilan =
                    dataTahap.status || "Belum Dimulai";

                  return (
                    <div
                      key={nomor}
                      className="rounded-lg border border-[#D3DCE8] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">

                        <div>
                          <p className="font-mono text-sm font-semibold text-[#183153]">
                            {nomor}
                          </p>

                          <p className="mt-1 text-xs text-[#68788F]">
                            {cariPelanggan(
                              idPelangganPesanan(item)
                            )}
                          </p>

                          <p className="mt-1 text-xs text-[#68788F]">
                            Tanggal pesanan: {item.tanggal || "-"}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-2 sm:items-end">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${warnaProgres(statusTampilan)}`}
                          >
                            {statusTampilan}
                          </span>

                          <span className="text-xs text-[#68788F]">
                            {statusTampilan === "Belum Dimulai"
                              ? "Belum memasuki tahap pengerjaan"
                              : `Tahap ${dataTahap.tahapAktif} dari 5`}
                          </span>
                        </div>
                      </div>

                      {/* BAR PROGRES */}
                      <div className="mt-4 flex gap-1.5">
                        {dataTahap.tahapan.map((tahap, index) => (
                          <div
                            key={index}
                            className={`h-2 flex-1 rounded-full ${
                              tahap.status === "Selesai" ||
                              tahap.status === "Disetujui"
                                ? "bg-green-500"
                                : tahap.status === "Sedang Berjalan"
                                ? "bg-blue-500"
                                : tahap.status === "Perlu Revisi"
                                ? "bg-red-500"
                                : "bg-slate-200"
                            }`}
                          />
                        ))}
                      </div>

                      {/* STATUS SETIAP TAHAP */}
                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                        {dataTahap.tahapan.map((tahap, index) => (
                          <div
                            key={index}
                            className="rounded bg-[#F5F7FA] p-2.5"
                          >
                            <p className="text-xs font-semibold text-[#183153]">
                              {index + 1}. {tahap.nama}
                            </p>

                            <p
                              className={`mt-1 text-xs font-medium ${
                                tahap.status === "Selesai" ||
                                tahap.status === "Disetujui"
                                  ? "text-green-700"
                                  : tahap.status === "Sedang Berjalan"
                                  ? "text-blue-700"
                                  : tahap.status === "Perlu Revisi"
                                  ? "text-red-700"
                                  : "text-[#68788F]"
                              }`}
                            >
                              {tahap.status}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* TOMBOL LANJUT */}
                      <div className="mt-4 flex justify-end border-t border-[#D3DCE8] pt-3">
                        
<button
  onClick={() => lanjutkanPesanan(item)}
  className="rounded bg-[#183153] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2864A6]"
>
  {dataTahap.status === "Belum Dimulai"
    ? "Mulai Proses"
    : dataTahap.status === "Disetujui"
    ? "Lihat Hasil"
    : "Lanjutkan Proses"}

  <span className="ml-2">→</span>
</button>

                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="py-8 text-center text-sm text-[#68788F]">
                  Belum ada pesanan yang sesuai dengan pencarian.
                </p>
              )}
            </div>
          </section>

          {/* RIWAYAT PERSETUJUAN */}
          <section className="overflow-hidden rounded-lg border border-[#D3DCE8] bg-white shadow-sm">

            <div className="border-b border-[#D3DCE8] p-5">
              <h2 className="font-semibold text-[#183153]">
                Riwayat Persetujuan Desain
              </h2>

              <p className="mt-1 text-xs text-[#68788F]">
                Informasi desain dan hasil persetujuan yang telah dicatat.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[#EFF2F7]">
                  <tr>
                    {[
                      "ID Persetujuan",
                      "ID Pesanan",
                      "Pelanggan",
                      "File Desain",
                      "Tanggal Desain",
                      "Versi",
                      "Status",
                      "Catatan",
                    ].map((judul) => (
                      <th
                        key={judul}
                        className="whitespace-nowrap px-3 py-3 text-xs font-semibold text-[#38485D]"
                      >
                        {judul}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#D3DCE8]">
                  {aktivitasTerbaru.length > 0 ? (
                    aktivitasTerbaru.map((item) => (
                      <tr
                        key={item.idPersetujuan}
                        className="hover:bg-[#F5F7FA]"
                      >
                        <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-[#183153]">
                          {item.idPersetujuan}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3 font-mono text-xs">
                          {item.nomorPesanan}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3 text-sm">
                          {namaPelanggan(item)}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3 text-xs text-[#2864A6]">
                          {item.fileDesain || "-"}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3 text-xs">
                          {item.tanggalDesain || "-"}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3 font-mono text-xs">
                          {item.versiDesain || "-"}
                        </td>

                        <td className="whitespace-nowrap px-3 py-3">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusWarna(item.statusPersetujuan)}`}
                          >
                            {item.statusPersetujuan || "-"}
                          </span>
                        </td>

                        <td className="max-w-48 px-3 py-3 text-xs">
                          {item.catatan || "-"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="8"
                        className="px-4 py-10 text-center text-sm text-[#68788F]"
                      >
                        Belum ada riwayat persetujuan desain.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default PersetujuanDesain;
