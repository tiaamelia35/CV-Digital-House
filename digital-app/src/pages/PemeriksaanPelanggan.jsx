
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import TahapanPersetujuan from "../components/TahapanPersetujuan";

const namaTahapan = [
  "Spesifikasi Pesanan",
  "Referensi Desain",
  "Pemeriksaan Pelanggan",
  "Hasil Persetujuan",
  "Disetujui / Revisi",
];

const dataContoh = [
  {
    idPersetujuanDesain: "DSN-2026-091",
    nomorPesanan: "ORD-2026-0142",
    idPengguna: "USR-003",
    fileDesain: "Mockup_Box_v1.2.pdf",
    tanggalDesain: "2026-12-14",
    versiDesain: "v1.2",
    statusPersetujuan: "Menunggu Persetujuan",
    catatan: "Periksa warna navy & posisi logo",
  },
  {
    idPersetujuanDesain: "DSN-2026-090",
    nomorPesanan: "ORD-2026-0141",
    idPengguna: "USR-003",
    fileDesain: "PaperBag_Final_v2.0.pdf",
    tanggalDesain: "2026-12-13",
    versiDesain: "v2.0",
    statusPersetujuan: "Disetujui",
    catatan: "ACC, siap cetak",
  },
];

function ambilData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function simpanData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function formatTanggal(tanggal) {
  if (!tanggal) return "-";

  return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function normalisasiIdPersetujuan(data) {
  const tahunSekarang = new Date().getFullYear();
  const idAda = data
    .map((item) => item.idPersetujuanDesain || item.idPersetujuan)
    .filter(Boolean);

  const idDenganTahun = idAda
    .map((id) => String(id).match(/^DSN-(\d{4})-(\d+)$/))
    .filter(Boolean);

  const tahun =
    idDenganTahun.length > 0
      ? Number(idDenganTahun[idDenganTahun.length - 1][1])
      : tahunSekarang;

  let nomorTerakhir = idDenganTahun
    .filter((match) => Number(match[1]) === tahun)
    .reduce((maksimum, match) => Math.max(maksimum, Number(match[2])), 0);

  return data.map((item) => {
    let id = item.idPersetujuanDesain || item.idPersetujuan;

    if (!id) {
      nomorTerakhir += 1;
      id = `DSN-${tahun}-${String(nomorTerakhir).padStart(3, "0")}`;
    }

    return {
      ...item,
      idPersetujuanDesain: id,
      idPersetujuan: id,
    };
  });
}

function buatIdPersetujuanBaru(data) {
  const tahun = new Date().getFullYear();
  const nomorTerbesar = data
    .map((item) => {
      const id = item.idPersetujuanDesain || item.idPersetujuan;
      const cocok = String(id || "").match(/^DSN-(\d{4})-(\d+)$/);
      return cocok && Number(cocok[1]) === tahun ? Number(cocok[2]) : 0;
    })
    .reduce((maksimum, nomor) => Math.max(maksimum, nomor), 0);

  return `DSN-${tahun}-${String(nomorTerbesar + 1).padStart(3, "0")}`;
}

function buatProgresAwal(nomor) {
  return {
    nomorPesanan: nomor,
    tahapAktif: 1,
    status: "Belum Dimulai",
    tahapan: namaTahapan.map((nama, index) => ({
      nama,
      status: index === 4 ? "Belum Diputuskan" : "Belum Dimulai",
    })),
  };
}

function PemeriksaanPelanggan() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const nomorDariURL = searchParams.get("pesanan");

  const [daftarPersetujuan, setDaftarPersetujuan] = useState([]);
  const [dataTerpilih, setDataTerpilih] = useState(null);
  const [tampilkanDetail, setTampilkanDetail] = useState(true);
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    tanggalDesain: "",
    versiDesain: "",
    statusPersetujuan: "Menunggu Persetujuan",
    fileDesain: "",
    catatan: "",
  });

  useEffect(() => {
    let data = ambilData("dataPersetujuanDesain");

    // Data contoh hanya dibuat jika belum ada data persetujuan.
    if (localStorage.getItem("dataPersetujuanDesain") === null) {
      data = dataContoh;
    }

    data = normalisasiIdPersetujuan(data);

    let terpilih = nomorDariURL
      ? data.find((item) => item.nomorPesanan === nomorDariURL)
      : data[0];

    if (nomorDariURL && !terpilih) {
      terpilih = {
        idPersetujuanDesain: buatIdPersetujuanBaru(data),
        idPersetujuan: buatIdPersetujuanBaru(data),
        nomorPesanan: nomorDariURL,
        idPengguna: "USR-003",
        fileDesain: "",
        tanggalDesain: "",
        versiDesain: "",
        statusPersetujuan: "Menunggu Persetujuan",
        catatan: "",
      };
      data = [...data, terpilih];
    }

    simpanData("dataPersetujuanDesain", data);
    setDaftarPersetujuan(data);

    if (terpilih) {
      setDataTerpilih(terpilih);
      setForm({
        tanggalDesain: terpilih.tanggalDesain || "",
        versiDesain: terpilih.versiDesain || "",
        statusPersetujuan:
          terpilih.statusPersetujuan || "Menunggu Persetujuan",
        fileDesain: terpilih.fileDesain || "",
        catatan: terpilih.catatan || "",
      });
    }
  }, [nomorDariURL]);

  const ubahForm = (e) => {
    const { name, value } = e.target;

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }));
  };

  const pilihData = (item) => {
    setDataTerpilih(item);

    setForm({
      tanggalDesain: item.tanggalDesain || "",
      versiDesain: item.versiDesain || "",
      statusPersetujuan:
        item.statusPersetujuan || "Menunggu Persetujuan",
      fileDesain: item.fileDesain || "",
      catatan: item.catatan || "",
    });

    setFile(null);
    setTampilkanDetail(true);

    navigate(
      `/pemeriksaan-pelanggan?pesanan=${encodeURIComponent(
        item.nomorPesanan
      )}`
    );
  };

  const simpanPersetujuan = () => {
    if (!dataTerpilih) {
      alert("Data persetujuan desain tidak ditemukan.");
      return;
    }

    if (
      !form.tanggalDesain ||
      !form.versiDesain.trim() ||
      !form.fileDesain.trim()
    ) {
      alert("Tanggal, versi, dan file desain harus diisi.");
      return;
    }

    const dataLama = ambilData("dataPersetujuanDesain");

    const dataBaru = dataLama.map((item) =>
      item.nomorPesanan === dataTerpilih.nomorPesanan
        ? {
            ...item,
            ...form,
          }
        : item
    );

    simpanData("dataPersetujuanDesain", dataBaru);
    setDaftarPersetujuan(dataBaru);

    const dataProgres = ambilData("progresPersetujuanDesain");

    let index = dataProgres.findIndex(
      (item) => item.nomorPesanan === dataTerpilih.nomorPesanan
    );

    if (index === -1) {
      dataProgres.push(buatProgresAwal(dataTerpilih.nomorPesanan));
      index = dataProgres.length - 1;
    }

    const progres = dataProgres[index];

    if (!Array.isArray(progres.tahapan)) {
      progres.tahapan = buatProgresAwal(
        dataTerpilih.nomorPesanan
      ).tahapan;
    }

    // Tahap 1 dan 2 sudah selesai ketika masuk ke tahap 3.
    progres.tahapan[0].status = "Selesai";
    progres.tahapan[1].status = "Selesai";
    progres.tahapan[2].status = "Selesai";

    if (form.statusPersetujuan === "Perlu Revisi") {
      // Jika perlu revisi, proses kembali ke Tahap 2.
      progres.tahapan[1].status = "Sedang Berjalan";
      progres.tahapan[2].status = "Belum Dimulai";
      progres.tahapan[3].status = "Belum Dimulai";
      progres.tahapan[4].status = "Perlu Revisi";
      progres.tahapAktif = 2;
      progres.status = "Perlu Revisi";
    } else {
      // Tahap 3 selalu dilanjutkan ke Tahap 4 terlebih dahulu.
      // Tahap 5 hanya dibuka setelah Tahap 4 dilanjutkan.
      progres.tahapan[2].status = "Selesai";
      progres.tahapan[3].status = "Sedang Berjalan";
      progres.tahapan[4].status = "Belum Diputuskan";
      progres.tahapAktif = 4;
      progres.status = "Sedang Berjalan";
    }

    simpanData("progresPersetujuanDesain", dataProgres);

    const dataTersimpan = dataBaru.find(
      (item) => item.nomorPesanan === dataTerpilih.nomorPesanan
    );

    setDataTerpilih(dataTersimpan);

    alert("Data persetujuan desain berhasil diperbarui.");
  };

  const lanjutKeTahapBerikutnya = () => {
    if (!dataTerpilih) return;

    const progres = ambilData("progresPersetujuanDesain").find(
      (item) => item.nomorPesanan === dataTerpilih.nomorPesanan
    );

    if (!progres) {
      alert("Silakan simpan pemeriksaan pelanggan terlebih dahulu.");
      return;
    }

    if (progres.status === "Perlu Revisi") {
      alert("Pesanan perlu revisi. Silakan lanjutkan kembali ke Tahap 2.");
      navigate(
        `/referensi-desain?pesanan=${encodeURIComponent(
          dataTerpilih.nomorPesanan
        )}`
      );
      return;
    }

    if (progres.tahapAktif === 4) {
      navigate(
        `/hasil-persetujuan?pesanan=${encodeURIComponent(
          dataTerpilih.nomorPesanan
        )}`
      );
    } else if (progres.tahapAktif === 5) {
      navigate(
        `/disetujui-revisi?pesanan=${encodeURIComponent(
          dataTerpilih.nomorPesanan
        )}`
      );
    }
  };

  const kembaliKeReferensi = () => {
    if (!dataTerpilih) return;

    const dataProgres = ambilData("progresPersetujuanDesain");
    const index = dataProgres.findIndex(
      (item) => item.nomorPesanan === dataTerpilih.nomorPesanan
    );

    let progres;
    if (index === -1) {
      progres = buatProgresAwal(dataTerpilih.nomorPesanan);
      dataProgres.push(progres);
    } else {
      progres = dataProgres[index];
    }

    progres.tahapAktif = 2;
    progres.status = "Sedang Berjalan";

    if (Array.isArray(progres.tahapan)) {
      if (progres.tahapan[0]) progres.tahapan[0].status = "Selesai";
      if (progres.tahapan[1]) progres.tahapan[1].status = "Sedang Berjalan";
      if (progres.tahapan[2]) progres.tahapan[2].status = "Belum Dimulai";
      if (progres.tahapan[3]) progres.tahapan[3].status = "Belum Dimulai";
      if (progres.tahapan[4]) progres.tahapan[4].status = "Belum Diputuskan";
    }

    if (index === -1) {
      dataProgres[dataProgres.length - 1] = progres;
    } else {
      dataProgres[index] = progres;
    }
    simpanData("progresPersetujuanDesain", dataProgres);

    navigate(
      `/referensi-desain?pesanan=${encodeURIComponent(
        dataTerpilih.nomorPesanan
      )}`
    );
  };

  const warnaStatus = (status) => {
    if (status === "Disetujui") {
      return "bg-success-container text-on-success-container";
    }

    if (status === "Perlu Revisi") {
      return "bg-error-container text-on-error-container";
    }

    return "bg-warning-container text-on-warning-container";
  };

  const pilihFile = (e) => {
    const fileTerpilih = e.target.files[0];

    if (fileTerpilih) {
      setFile(fileTerpilih);
      setForm((sebelumnya) => ({
        ...sebelumnya,
        fileDesain: fileTerpilih.name,
      }));
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30] font-['Inter']">
      {/* Sidebar */}
      <aside className="hidden lg:flex lg:w-64 flex-col bg-[#183153] text-white shrink-0 min-h-screen">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="text-sm font-semibold">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Desain & Produksi</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <Link
            to="/dashboard-desain-produksi"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>

          <Link
            to="/persetujuan-desain"
            className="flex items-center gap-3 px-3 py-2.5 rounded bg-[#2864A6] text-white"
          >
            <span className="material-symbols-outlined">palette</span>
            Persetujuan Desain
          </Link>

          <Link
            to="/barang"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">inventory_2</span>
            Data Barang
          </Link>

          <Link
            to="/bahan"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">layers</span>
            Data Bahan
          </Link>

          <Link
            to="/penerimaan-barang"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">local_shipping</span>
            Penerimaan Barang
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 rounded text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <h1 className="text-lg font-semibold text-[#183153]">
            Mengelola Persetujuan Desain
          </h1>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#D3DCE8]">
            <div className="w-8 h-8 rounded-full bg-[#006A66] text-white flex items-center justify-center text-xs font-semibold">
              DL
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold">Dewi Lestari</p>
              <p className="text-xs text-[#38485D]">Desain & Produksi</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto">
          {/* Breadcrumb dan Tombol Navigasi */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav className="flex items-center gap-2 text-xs text-[#38485D]">
              <Link
                to="/dashboard-desain-produksi"
                className="hover:text-[#183153]"
              >
                Dashboard
              </Link>
              <span className="material-symbols-outlined text-base">
                chevron_right
              </span>
              <span className="text-[#183153] font-semibold">
                Persetujuan Desain
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTampilkanDetail(false)}
                className={`px-3 py-1.5 rounded border border-[#D3DCE8] text-xs font-medium ${
                  !tampilkanDetail
                    ? "bg-[#183153] text-white"
                    : "bg-white text-[#183153]"
                }`}
              >
                Daftar Persetujuan
              </button>

              <button
                type="button"
                onClick={() => setTampilkanDetail(true)}
                className={`px-3 py-1.5 rounded text-xs font-medium ${
                  tampilkanDetail
                    ? "bg-[#183153] text-white"
                    : "bg-white border border-[#D3DCE8] text-[#183153]"
                }`}
              >
                Detail & Alur Desain
              </button>
            </div>
          </div>

          {/* Alur 5 Tahap */}
          <TahapanPersetujuan
            nomorPesanan={nomorDariURL || dataTerpilih?.nomorPesanan}
          />

          {/* Daftar Persetujuan */}
          <section className="bg-white rounded-md border border-[#D3DCE8] shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[#D3DCE8]">
              <h2 className="text-sm font-semibold text-[#183153]">
                Daftar Persetujuan Desain
              </h2>
              <p className="text-xs text-[#68788F] mt-1">
                Pilih pesanan untuk melihat dan mengelola pemeriksaan desain.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#EFF2F7] border-b border-[#D3DCE8]">
                  <tr>
                    {[
                      "ID Persetujuan Desain",
                      "ID Pesanan",
                      "ID Pengguna",
                      "File Desain",
                      "Tanggal Desain",
                      "Versi Desain",
                      "Status Persetujuan",
                      "Catatan",
                      "Aksi",
                    ].map((judul) => (
                      <th
                        key={judul}
                        className="px-3 py-3 text-xs font-semibold text-[#38485D] whitespace-nowrap"
                      >
                        {judul}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#D3DCE8]">
                  {daftarPersetujuan.length > 0 ? (
                    daftarPersetujuan.map((item) => (
                      <tr
                        key={item.idPersetujuanDesain || item.nomorPesanan}
                        className={`hover:bg-[#EFF2F7] ${
                          dataTerpilih?.nomorPesanan === item.nomorPesanan
                            ? "bg-[#EBF1FF]"
                            : ""
                        }`}
                      >
                        <td className="px-3 py-3.5 font-mono text-xs text-[#183153] whitespace-nowrap">
                          {item.idPersetujuanDesain || "-"}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs whitespace-nowrap">
                          {item.nomorPesanan || "-"}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#38485D] whitespace-nowrap">
                          {item.idPengguna || "-"}
                        </td>
                        <td className="px-3 py-3.5 text-sm text-[#2864A6] whitespace-nowrap">
                          {item.fileDesain || "-"}
                        </td>
                        <td className="px-3 py-3.5 text-xs text-[#38485D] whitespace-nowrap">
                          {formatTanggal(item.tanggalDesain)}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs whitespace-nowrap">
                          {item.versiDesain || "-"}
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${warnaStatus(
                              item.statusPersetujuan
                            )}`}
                          >
                            {item.statusPersetujuan || "Menunggu Persetujuan"}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 text-sm text-[#38485D]">
                          {item.catatan || "-"}
                        </td>
                        <td className="px-3 py-3.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => pilihData(item)}
                            className="text-[#2864A6] hover:underline text-xs font-semibold"
                          >
                            {item.statusPersetujuan === "Disetujui"
                              ? "Detail"
                              : "Kelola"}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="9"
                        className="px-4 py-8 text-center text-sm text-[#68788F]"
                      >
                        Belum ada data persetujuan desain.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detail dan Preview */}
          {tampilkanDetail && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Preview File */}
              <div className="lg:col-span-6 bg-white rounded-md border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-[#183153]">
                      Pratinjau File Desain
                    </h2>
                    <p className="text-xs text-[#38485D] mt-1">
                      {dataTerpilih?.idPersetujuanDesain || "-"} •{" "}
                      {dataTerpilih?.nomorPesanan || "-"} • Versi{" "}
                      {form.versiDesain || "-"}
                    </p>
                  </div>

                  {dataTerpilih && (
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${warnaStatus(
                        form.statusPersetujuan
                      )}`}
                    >
                      {form.statusPersetujuan}
                    </span>
                  )}
                </div>

                <div className="w-full h-72 rounded border border-[#D3DCE8] bg-[#EFF2F7] flex items-center justify-center overflow-hidden">
                  {file && file.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt="Preview desain"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-[#68788F]">
                      <span className="material-symbols-outlined text-6xl">
                        description
                      </span>
                      <p className="text-sm mt-2">
                        {form.fileDesain || "Belum ada file desain"}
                      </p>
                      <p className="text-xs mt-1">
                        Pratinjau tersedia untuk file gambar.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-xs text-[#2864A6] break-all">
                    {form.fileDesain || "-"}
                  </span>

                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#D3DCE8] text-xs font-semibold text-[#183153] hover:bg-[#EFF2F7] cursor-pointer whitespace-nowrap">
                    <span className="material-symbols-outlined text-lg">
                      upload_file
                    </span>
                    Unggah File Desain
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={pilihFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Form Detail */}
              <div className="lg:col-span-6 bg-white rounded-md border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">
                <h3 className="text-base font-semibold text-[#183153] border-b border-[#D3DCE8] pb-2">
                  Detail Persetujuan Desain
                </h3>

                {!dataTerpilih ? (
                  <p className="text-sm text-[#68788F]">
                    Pilih data persetujuan desain terlebih dahulu.
                  </p>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          ID Persetujuan Desain
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={dataTerpilih.idPersetujuanDesain || ""}
                          className="rounded border border-[#D3DCE8] bg-[#EFF2F7] px-3 py-2 text-xs font-mono text-[#183153]"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          ID Pesanan
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={dataTerpilih.nomorPesanan || ""}
                          className="rounded border border-[#D3DCE8] bg-[#EFF2F7] px-3 py-2 text-xs font-mono"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          ID Pengguna
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={dataTerpilih.idPengguna || ""}
                          className="rounded border border-[#D3DCE8] bg-[#EFF2F7] px-3 py-2 text-xs font-mono"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          Tanggal Desain
                        </span>
                        <input
                          type="date"
                          name="tanggalDesain"
                          value={form.tanggalDesain}
                          onChange={ubahForm}
                          className="rounded border border-[#D3DCE8] px-3 py-2 text-sm focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6]"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          Versi Desain
                        </span>
                        <input
                          type="text"
                          name="versiDesain"
                          value={form.versiDesain}
                          onChange={ubahForm}
                          className="rounded border border-[#D3DCE8] px-3 py-2 text-sm font-mono focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6]"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold">
                          Status Persetujuan
                        </span>
                        <select
                          name="statusPersetujuan"
                          value={form.statusPersetujuan}
                          onChange={ubahForm}
                          className="rounded border border-[#D3DCE8] px-3 py-2 text-sm focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6]"
                        >
                          <option>Menunggu Persetujuan</option>
                          <option>Disetujui</option>
                          <option>Perlu Revisi</option>
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className="text-xs font-semibold">
                          File Desain
                        </span>
                        <input
                          type="text"
                          name="fileDesain"
                          value={form.fileDesain}
                          onChange={ubahForm}
                          className="rounded border border-[#D3DCE8] px-3 py-2 text-sm font-mono focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6]"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className="text-xs font-semibold">Catatan</span>
                        <textarea
                          rows="3"
                          name="catatan"
                          value={form.catatan}
                          onChange={ubahForm}
                          placeholder="Tuliskan catatan persetujuan atau revisi..."
                          className="rounded border border-[#D3DCE8] px-3 py-2 text-sm focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6]"
                        />
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={simpanPersetujuan}
                      className="w-full py-2.5 rounded bg-[#183153] text-white text-sm font-semibold hover:bg-[#2864A6]"
                    >
                      Simpan Persetujuan Desain
                    </button>

                    <div className="flex flex-wrap justify-between gap-3 pt-2 border-t border-[#D3DCE8]">
                      <button
                        type="button"
                        onClick={kembaliKeReferensi}
                        className="px-4 py-2 rounded border border-[#D3DCE8] text-[#183153] text-xs font-semibold hover:bg-[#EFF2F7]"
                      >
                        Kembali ke Tahap 2
                      </button>

                      <button
                        type="button"
                        onClick={lanjutKeTahapBerikutnya}
                        className="px-4 py-2 rounded bg-[#16A6A1] text-white text-xs font-semibold hover:bg-[#006A66]"
                      >
                        Lanjutkan Proses
                      </button>
                    </div>
                  </>
                )}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default PemeriksaanPelanggan;
