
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
    month: "long",
    year: "numeric",
  });
}

function HasilPersetujuan() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nomorPesanan = searchParams.get("pesanan");

  const [dataDesain, setDataDesain] = useState(null);
  const [progres, setProgres] = useState(null);

  useEffect(() => {
    const daftarDesain = ambilData("dataPersetujuanDesain");
    const daftarProgres = ambilData("progresPersetujuanDesain");

    const desain = daftarDesain.find(
      (item) => item.nomorPesanan === nomorPesanan
    );

    const progresPesanan = daftarProgres.find(
      (item) => item.nomorPesanan === nomorPesanan
    );

    setDataDesain(desain || null);
    setProgres(progresPesanan || null);
  }, [nomorPesanan]);

  const lanjutKeTahap5 = () => {
    if (!nomorPesanan || !progres) {
      alert("Data progres pesanan tidak ditemukan.");
      return;
    }

    if (progres.status === "Perlu Revisi") {
      navigate(
        `/referensi-desain?pesanan=${encodeURIComponent(nomorPesanan)}`
      );
      return;
    }

    const daftarProgres = ambilData("progresPersetujuanDesain");

    const dataBaru = daftarProgres.map((item) => {
      if (item.nomorPesanan !== nomorPesanan) return item;

      const tahapan = [...item.tahapan];

      tahapan[0] = { ...tahapan[0], status: "Selesai" };
      tahapan[1] = { ...tahapan[1], status: "Selesai" };
      tahapan[2] = { ...tahapan[2], status: "Selesai" };
      tahapan[3] = { ...tahapan[3], status: "Selesai" };

      if (item.status !== "Disetujui") {
        tahapan[4] = {
          ...tahapan[4],
          status: "Belum Diputuskan",
        };
      }

      return {
        ...item,
        tahapan,
        tahapAktif: 5,
        status: item.status === "Disetujui" ? "Disetujui" : "Sedang Berjalan",
      };
    });

    simpanData("progresPersetujuanDesain", dataBaru);

    navigate(
      `/disetujui-revisi?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  const kembaliKeTahap3 = () => {
    navigate(
      `/pemeriksaan-pelanggan?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  const warnaStatus = (status) => {
    if (status === "Disetujui") {
      return "bg-green-100 text-green-800";
    }

    if (status === "Perlu Revisi") {
      return "bg-red-100 text-red-800";
    }

    return "bg-amber-100 text-amber-800";
  };

  if (!nomorPesanan || !dataDesain || !progres) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6">
        <div className="bg-white rounded-lg border border-[#D3DCE8] p-8 max-w-md w-full text-center">
          <span className="material-symbols-outlined text-5xl text-[#68788F]">
            search_off
          </span>
          <h1 className="text-lg font-semibold text-[#183153] mt-3">
            Data Persetujuan Tidak Ditemukan
          </h1>
          <p className="text-sm text-[#68788F] mt-2">
            Data pesanan atau progres belum tersedia.
          </p>
          <button
            onClick={() => navigate("/persetujuan-desain")}
            className="mt-5 px-5 py-2.5 rounded bg-[#183153] text-white text-sm"
          >
            Kembali ke Daftar Persetujuan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30] font-['Inter']">
      <aside className="hidden lg:flex lg:w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="text-sm font-semibold">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Desain & Produksi</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2">
          <Link
            to="/dashboard-desain-produksi"
            className="px-3 py-2.5 rounded text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            Dashboard
          </Link>
          <Link
            to="/persetujuan-desain"
            className="px-3 py-2.5 rounded bg-[#2864A6] text-sm"
          >
            Persetujuan Desain
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="text-sm text-[#D5E3FF]">
            Keluar
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-[#183153]">
            Hasil Persetujuan Desain
          </h1>
          <span className="text-xs text-[#38485D]">Dewi Lestari</span>
        </header>

        <main className="max-w-6xl mx-auto p-6 flex flex-col gap-6">
          <div>
            <p className="text-xs text-[#68788F]">
              Dashboard / Persetujuan Desain / Hasil Persetujuan
            </p>
            <h2 className="text-xl font-semibold text-[#183153] mt-2">
              Tahap 4 - Hasil Persetujuan
            </h2>
            <p className="text-sm text-[#68788F] mt-1">
              Periksa kembali hasil pemeriksaan desain untuk pesanan berikut.
            </p>
          </div>

          <TahapanPersetujuan
            nomorPesanan={nomorPesanan}
            tahapan={progres?.tahapan}
          />

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs text-[#68788F]">Nomor Pesanan</p>
                <h3 className="text-lg font-semibold text-[#183153] mt-1">
                  {nomorPesanan}
                </h3>
              </div>
              <span
                className={`h-fit px-3 py-1.5 rounded-full text-xs font-semibold ${warnaStatus(
                  dataDesain.statusPersetujuan
                )}`}
              >
                {dataDesain.statusPersetujuan || "Menunggu Persetujuan"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              <div>
                <p className="text-xs text-[#68788F]">ID Persetujuan Desain</p>
                <p className="text-sm font-medium mt-1">
                  {dataDesain.idPersetujuanDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">ID Pengguna</p>
                <p className="text-sm font-medium mt-1">
                  {dataDesain.idPengguna || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Tanggal Desain</p>
                <p className="text-sm font-medium mt-1">
                  {formatTanggal(dataDesain.tanggalDesain)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">File Desain</p>
                <p className="text-sm font-medium mt-1 break-all">
                  {dataDesain.fileDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Versi Desain</p>
                <p className="text-sm font-medium mt-1">
                  {dataDesain.versiDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Tahap Aktif</p>
                <p className="text-sm font-medium mt-1">
                  {progres.tahapAktif} dari 5
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-5">
            <h3 className="text-base font-semibold text-[#183153]">
              Ringkasan Alur Persetujuan
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mt-5">
              {namaTahapan.map((nama, index) => {
                const status = progres.tahapan?.[index]?.status || "Belum Dimulai";

                return (
                  <div
                    key={nama}
                    className="rounded-lg border border-[#D3DCE8] p-3"
                  >
                    <p className="text-xs text-[#68788F]">
                      Tahap {index + 1}
                    </p>
                    <p className="text-xs font-semibold text-[#183153] mt-1">
                      {nama}
                    </p>
                    <p className="text-xs mt-3 font-medium">{status}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-5">
            <h3 className="text-base font-semibold text-[#183153]">
              Catatan Pemeriksaan
            </h3>
            <div className="mt-3 rounded bg-[#F5F7FA] p-4 text-sm text-[#38485D]">
              {dataDesain.catatan || "Tidak ada catatan pemeriksaan."}
            </div>
          </section>

          <div className="flex flex-wrap justify-between gap-3">
            <button
              onClick={kembaliKeTahap3}
              className="px-5 py-2.5 rounded border border-[#D3DCE8] bg-white text-[#183153] text-sm font-semibold"
            >
              Kembali ke Tahap 3
            </button>

            <button
              onClick={lanjutKeTahap5}
              className="px-5 py-2.5 rounded bg-[#16A6A1] text-white text-sm font-semibold hover:bg-[#006A66]"
            >
              Lanjutkan ke Tahap 5
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default HasilPersetujuan;
