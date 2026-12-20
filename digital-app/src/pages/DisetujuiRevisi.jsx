
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import TahapanPersetujuan from "../components/TahapanPersetujuan";

function ambilData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function DisetujuiRevisi() {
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

  const kembaliKeTahap2 = () => {
    navigate(
      `/referensi-desain?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  const kembaliKeTahap4 = () => {
    navigate(
      `/hasil-persetujuan?pesanan=${encodeURIComponent(nomorPesanan)}`
    );
  };

  const status = dataDesain?.statusPersetujuan || "Menunggu Persetujuan";

  const disetujui = status === "Disetujui";
  const perluRevisi = status === "Perlu Revisi";

  if (!nomorPesanan || !dataDesain || !progres) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6">
        <div className="bg-white rounded-lg border border-[#D3DCE8] p-8 max-w-md w-full text-center">
          <span className="material-symbols-outlined text-5xl text-[#68788F]">
            search_off
          </span>
          <h1 className="text-lg font-semibold text-[#183153] mt-3">
            Hasil Persetujuan Tidak Ditemukan
          </h1>
          <p className="text-sm text-[#68788F] mt-2">
            Data pesanan atau hasil persetujuan belum tersedia.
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
            Keputusan Akhir Persetujuan
          </h1>
          <span className="text-xs text-[#38485D]">Dewi Lestari</span>
        </header>

        <main className="max-w-5xl mx-auto p-6 flex flex-col gap-6">
          <div>
            <p className="text-xs text-[#68788F]">
              Dashboard / Persetujuan Desain / Disetujui atau Revisi
            </p>
            <h2 className="text-xl font-semibold text-[#183153] mt-2">
              Tahap 5 - Disetujui / Revisi
            </h2>
            <p className="text-sm text-[#68788F] mt-1">
              Informasi keputusan akhir untuk pesanan {nomorPesanan}.
            </p>
          </div>

          <TahapanPersetujuan
            nomorPesanan={nomorPesanan}
            tahapan={progres?.tahapan}
          />

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-8 text-center">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                disetujui
                  ? "bg-green-100 text-green-700"
                  : perluRevisi
                  ? "bg-red-100 text-red-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              <span className="material-symbols-outlined text-4xl">
                {disetujui
                  ? "check_circle"
                  : perluRevisi
                  ? "edit"
                  : "hourglass_top"}
              </span>
            </div>

            <h3 className="text-xl font-semibold text-[#183153] mt-4">
              {disetujui
                ? "Desain Telah Disetujui"
                : perluRevisi
                ? "Desain Memerlukan Revisi"
                : "Menunggu Keputusan Persetujuan"}
            </h3>

            <p className="text-sm text-[#68788F] max-w-xl mx-auto mt-2">
              {disetujui
                ? "Desain telah disetujui dan dapat dilanjutkan ke proses produksi."
                : perluRevisi
                ? "Desain perlu diperbaiki berdasarkan catatan pemeriksaan sebelum diajukan kembali."
                : "Keputusan akhir belum diberikan. Silakan menunggu hasil persetujuan pelanggan."}
            </p>

            <span
              className={`inline-block mt-5 px-4 py-2 rounded-full text-sm font-semibold ${
                disetujui
                  ? "bg-green-100 text-green-800"
                  : perluRevisi
                  ? "bg-red-100 text-red-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {status}
            </span>
          </section>

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-5">
            <h3 className="text-base font-semibold text-[#183153] border-b border-[#D3DCE8] pb-3">
              Detail Keputusan
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              <div>
                <p className="text-xs text-[#68788F]">Nomor Pesanan</p>
                <p className="text-sm font-semibold mt-1">{nomorPesanan}</p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">
                  ID Persetujuan Desain
                </p>
                <p className="text-sm font-semibold mt-1">
                  {dataDesain.idPersetujuanDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">File Desain</p>
                <p className="text-sm font-semibold mt-1 break-all">
                  {dataDesain.fileDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Versi Desain</p>
                <p className="text-sm font-semibold mt-1">
                  {dataDesain.versiDesain || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Status Progres</p>
                <p className="text-sm font-semibold mt-1">
                  {progres.status}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#68788F]">Tahap Aktif</p>
                <p className="text-sm font-semibold mt-1">
                  {progres.tahapAktif} dari 5
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#38485D]">
                Catatan Keputusan
              </p>
              <div className="mt-2 rounded bg-[#F5F7FA] p-4 text-sm text-[#38485D]">
                {dataDesain.catatan || "Tidak ada catatan."}
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#D3DCE8] rounded-lg p-5">
            <h3 className="text-base font-semibold text-[#183153]">
              Status Kelima Tahapan
            </h3>

            <div className="flex flex-col gap-3 mt-4">
              {progres.tahapan?.map((tahap, index) => (
                <div
                  key={tahap.nama || index}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D3DCE8] pb-3 last:border-0"
                >
                  <p className="text-sm text-[#38485D]">
                    {index + 1}. {tahap.nama}
                  </p>
                  <span className="text-xs font-semibold text-[#183153]">
                    {tahap.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap justify-between gap-3">
            {perluRevisi ? (
              <button
                onClick={kembaliKeTahap2}
                className="px-5 py-2.5 rounded bg-[#16A6A1] text-white text-sm font-semibold hover:bg-[#006A66]"
              >
                Kembali ke Tahap 2 untuk Revisi
              </button>
            ) : (
              <button
                onClick={kembaliKeTahap4}
                className="px-5 py-2.5 rounded border border-[#D3DCE8] bg-white text-[#183153] text-sm font-semibold"
              >
                Kembali ke Tahap 4
              </button>
            )}

            <button
              onClick={() => navigate("/persetujuan-desain")}
              className="px-5 py-2.5 rounded bg-[#183153] text-white text-sm font-semibold hover:bg-[#2864A6]"
            >
              Kembali ke Daftar Persetujuan
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DisetujuiRevisi;
