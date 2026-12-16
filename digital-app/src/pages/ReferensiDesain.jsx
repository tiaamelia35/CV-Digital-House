
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

// Nama seluruh tahapan
const namaTahapan = [
  "Spesifikasi Pesanan",
  "Referensi Desain",
  "Pemeriksaan Pelanggan",
  "Hasil Persetujuan",
  "Disetujui / Revisi",
];

// Membaca progres dari localStorage
const ambilProgres = () => {
  try {
    const data = JSON.parse(
      localStorage.getItem("progresPersetujuanDesain") || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

// Menyimpan progres ke localStorage
const simpanProgres = (data) => {
  localStorage.setItem(
    "progresPersetujuanDesain",
    JSON.stringify(data)
  );
};

function ReferensiDesain() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const nomorPesanan = searchParams.get("pesanan");

  const [dataProgres, setDataProgres] = useState(null);

  // Mengambil data progres pesanan
  useEffect(() => {
    if (!nomorPesanan) {
      setDataProgres(null);
      return;
    }

    const data = ambilProgres();

    const progresPesanan = data.find(
      (item) => item.nomorPesanan === nomorPesanan
    );

    setDataProgres(progresPesanan || null);
  }, [nomorPesanan]);

  // Kembali ke tahap 1 tanpa mengubah progres
  const kembaliKeSpesifikasi = () => {
    if (!nomorPesanan) {
      navigate("/persetujuan-desain");
      return;
    }

    navigate(
      `/spesifikasi-pesanan?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  // Melanjutkan ke tahap 3
  const lanjutKePemeriksaan = () => {
    if (!nomorPesanan) {
      alert("Nomor pesanan tidak ditemukan.");
      return;
    }

    const data = ambilProgres();

    const index = data.findIndex(
      (item) => item.nomorPesanan === nomorPesanan
    );

    if (index === -1) {
      alert("Data progres pesanan tidak ditemukan.");
      return;
    }

    const progres = data[index];

    if (!progres.tahapan || progres.tahapan.length < 5) {
      alert("Data tahapan persetujuan desain belum lengkap.");
      return;
    }

    // Pastikan tahap 1 sudah selesai
    if (progres.tahapan[0].status !== "Selesai") {
      alert("Selesaikan Spesifikasi Pesanan terlebih dahulu.");
      return;
    }

    // Cegah pengguna melompati tahap 2
    if (progres.tahapAktif < 2) {
      alert("Selesaikan tahap sebelumnya terlebih dahulu.");
      return;
    }

    // Jika tahap 2 sedang aktif, selesaikan dan lanjutkan
    if (progres.tahapAktif === 2) {
      progres.tahapan[1].status = "Selesai";
      progres.tahapan[2].status = "Sedang Berjalan";
      progres.tahapAktif = 3;
      progres.status = "Sedang Berjalan";

      data[index] = progres;

      simpanProgres(data);
      setDataProgres(progres);
    }

    // Jika tahap 2 sudah selesai, cukup buka tahap 3
    navigate(
      `/pemeriksaan-pelanggan?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  // Menentukan status setiap tahapan
  const ambilStatusTahap = (index) => {
    if (!dataProgres?.tahapan?.[index]) {
      return index === 0 ? "Belum Dimulai" : "Belum Dimulai";
    }

    return dataProgres.tahapan[index].status || "Belum Dimulai";
  };

  // Menentukan tampilan status
  const warnaStatus = (status) => {
    if (status === "Selesai" || status === "Disetujui") {
      return "text-green-700";
    }

    if (status === "Sedang Berjalan") {
      return "text-[#16A6A1]";
    }

    if (status === "Perlu Revisi") {
      return "text-red-600";
    }

    return "text-[#68788F]";
  };

  const ikonTahap = (index, status) => {
    if (status === "Selesai") {
      return "check";
    }

    return String(index + 1);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-[#0B1C30]">

      {/* SIDEBAR */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#183153] text-white lg:flex">

        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-[#16A6A1] font-semibold">
            DH
          </div>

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

          <Link
            to="/dashboard-desain-produksi"
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">
              dashboard
            </span>
            Dashboard
          </Link>

          <Link
            to="/persetujuan-desain"
            className="flex items-center gap-3 rounded bg-[#2864A6] px-3 py-2.5 text-sm font-medium text-white"
          >
            <span className="material-symbols-outlined">
              palette
            </span>
            Persetujuan Desain
          </Link>

          <Link
            to="/barang"
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">
              inventory_2
            </span>
            Data Barang
          </Link>

          <Link
            to="/bahan"
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">
              layers
            </span>
            Data Bahan
          </Link>

          <Link
            to="/penerimaan-barang"
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">
              local_shipping
            </span>
            Penerimaan Barang
          </Link>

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

        {/* HEADER */}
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

        {/* ISI HALAMAN */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 sm:p-6">

          {/* BREADCRUMB */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#38485D]">

            <Link to="/dashboard-desain-produksi">
              Dashboard
            </Link>

            <span className="material-symbols-outlined text-base">
              chevron_right
            </span>

            <Link to="/persetujuan-desain">
              Persetujuan Desain
            </Link>

            <span className="material-symbols-outlined text-base">
              chevron_right
            </span>

            <span className="font-semibold text-[#183153]">
              Referensi Desain
            </span>

          </div>

          {/* JUDUL HALAMAN */}
          <section className="flex flex-col gap-3">

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16A6A1]">
                Tahap 2 dari 5
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#183153]">
                Alur Persetujuan Desain Produksi
              </h2>

              <p className="mt-2 text-sm text-[#68788F]">
                Kelola referensi desain berdasarkan spesifikasi pesanan pelanggan sebelum melanjutkan ke pemeriksaan pelanggan.
              </p>
            </div>

            <div>
              <button
                onClick={kembaliKeSpesifikasi}
                className="flex items-center gap-2 rounded border border-[#D3DCE8] bg-white px-4 py-2 text-sm font-semibold text-[#38485D] hover:bg-[#F5F7FA]"
              >
                <span className="material-symbols-outlined text-lg">
                  arrow_back
                </span>

                Kembali
              </button>
            </div>

          </section>

          {/* STEPPER TAHAPAN */}
          <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">

            <div className="mb-5">
              <h3 className="font-semibold text-[#183153]">
                Tahapan Persetujuan Desain
              </h3>

              <p className="mt-1 text-sm text-[#68788F]">
                Proses pemeriksaan desain dari awal hingga keputusan akhir.
              </p>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-[#16A6A1]">
                Tahap 2 dari 5
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">

              {namaTahapan.map((nama, index) => {
                const status = ambilStatusTahap(index);
                const tahapSelesai = status === "Selesai";
                const tahapAktif =
                  dataProgres?.tahapAktif === index + 1;

                return (
                  <div
                    key={nama}
                    className={`rounded-lg border p-4 ${
                      tahapAktif
                        ? "border-[#16A6A1] bg-[#F0FAF9]"
                        : tahapSelesai
                        ? "border-[#D3DCE8] bg-[#F8FAFC]"
                        : "border-[#D3DCE8] bg-white"
                    }`}
                  >

                    <div
                      className={`mb-3 flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                        tahapSelesai
                          ? "bg-green-100 text-green-700"
                          : tahapAktif
                          ? "bg-[#16A6A1] text-white"
                          : "bg-[#EEF2F7] text-[#68788F]"
                      }`}
                    >
                      {tahapSelesai ? (
                        <span className="material-symbols-outlined text-xl">
                          check
                        </span>
                      ) : (
                        index + 1
                      )}
                    </div>

                    <p className="text-sm font-semibold leading-snug text-[#183153]">
                      {nama}
                    </p>

                    <p className={`mt-2 text-xs font-medium ${warnaStatus(status)}`}>
                      {status}
                    </p>

                  </div>
                );
              })}

            </div>

          </section>

          {/* INFORMASI PESANAN */}
          <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">

            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#16A6A1]">
                receipt_long
              </span>

              <h3 className="font-semibold text-[#183153]">
                Informasi Pesanan
              </h3>
            </div>

            {nomorPesanan ? (
              <div className="mt-4 rounded-lg bg-[#F5F7FA] p-4">

                <p className="text-xs text-[#68788F]">
                  Nomor Pesanan
                </p>

                <p className="mt-1 font-mono text-base font-semibold text-[#183153]">
                  {nomorPesanan}
                </p>

              </div>
            ) : (
              <div className="mt-4 rounded-lg bg-[#F5F7FA] p-5 text-center">
                <span className="material-symbols-outlined text-3xl text-[#9AA9BB]">
                  inbox
                </span>

                <p className="mt-2 text-sm font-semibold text-[#183153]">
                  Pesanan tidak ditemukan
                </p>

                <p className="mt-1 text-xs text-[#68788F]">
                  Silakan pilih pesanan melalui halaman Persetujuan Desain.
                </p>
              </div>
            )}

          </section>

          {/* REFERENSI DESAIN */}
          <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">

            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#16A6A1]">
                design_services
              </span>

              <h3 className="font-semibold text-[#183153]">
                Referensi Desain
              </h3>
            </div>

            <p className="mt-2 text-sm text-[#68788F]">
              Bagian ini digunakan untuk mencatat dan mengelola referensi desain yang akan digunakan dalam proses produksi.
            </p>

            <div className="mt-5 flex min-h-48 flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#D3DCE8] bg-[#F9FAFC] p-6 text-center">

              <span className="material-symbols-outlined text-4xl text-[#9AA9BB]">
                image
              </span>

              <p className="mt-3 text-sm font-semibold text-[#183153]">
                Area Referensi Desain
              </p>

              <p className="mt-1 max-w-md text-xs text-[#68788F]">
                Area untuk menampilkan atau mengelola referensi desain pesanan.
              </p>

            </div>

          </section>

          {/* NAVIGASI TAHAP */}
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">

            <button
              onClick={kembaliKeSpesifikasi}
              className="flex items-center gap-2 rounded border border-[#D3DCE8] px-4 py-2.5 text-sm font-semibold text-[#38485D] hover:bg-[#F5F7FA]"
            >
              <span className="material-symbols-outlined text-lg">
                arrow_back
              </span>

              Sebelumnya
            </button>

            <button
              onClick={lanjutKePemeriksaan}
              disabled={!nomorPesanan || !dataProgres}
              className="flex items-center gap-2 rounded bg-[#183153] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2864A6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Lanjut ke Pemeriksaan Pelanggan

              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </button>

          </section>

        </main>
      </div>
    </div>
  );
}

export default ReferensiDesain;
    