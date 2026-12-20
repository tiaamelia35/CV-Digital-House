const namaTahapan = [
  "Spesifikasi Pesanan",
  "Referensi Desain",
  "Pemeriksaan Pelanggan",
  "Hasil Persetujuan",
  "Disetujui / Revisi",
];

export default function TahapanPersetujuan({
  nomorPesanan,
  tahapan: tahapanProp,
}) {
  let progress = null;

  try {
    const semuaProgres = JSON.parse(
      localStorage.getItem("progresPersetujuanDesain") || "[]"
    );
    progress =
      semuaProgres.find(
        (item) => item.nomorPesanan === nomorPesanan
      ) || null;
  } catch {
    progress = null;
  }

  const tahapan =
    tahapanProp || progress?.tahapan || [];
  const tahapAktif =
    progress?.tahapAktif ||
    tahapan.findIndex((item) => item.status === "Sedang Berjalan") + 1 ||
    1;

  return (
    <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#183153]">
            Tahapan Persetujuan Desain
          </h3>
          <p className="mt-1 text-xs text-[#68788F]">
            Proses pemeriksaan desain dari awal hingga keputusan akhir.
          </p>
        </div>
        <span className="rounded-full bg-[#E6F6F5] px-3 py-1.5 text-xs font-semibold text-[#119B96]">
          Tahap {tahapAktif} dari 5
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {namaTahapan.map((nama, index) => {
          const status =
            tahapan[index]?.status ||
            (index + 1 === tahapAktif
              ? "Sedang Berjalan"
              : "Belum Diputuskan");
          const selesai =
            status === "Selesai" || index + 1 < tahapAktif;
          const aktif =
            !selesai &&
            (index + 1 === tahapAktif ||
              (!tahapAktif && index === 0));

          return (
            <div
              key={nama}
              className={`rounded-lg border p-4 ${
                aktif
                  ? "border-[#16A6A1] bg-[#EAF8F7]"
                  : selesai
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-[#D3DCE8] bg-white"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                    selesai
                      ? "bg-emerald-500 text-white"
                      : aktif
                      ? "bg-[#16A6A1] text-white"
                      : "bg-[#F1F4F8] text-[#68788F]"
                  }`}
                >
                  {selesai ? (
                    <span className="material-symbols-outlined text-lg">
                      check
                    </span>
                  ) : (
                    index + 1
                  )}
                </div>
                {aktif && (
                  <span className="h-2 w-2 rounded-full bg-[#16A6A1]" />
                )}
              </div>

              <p className="min-h-10 text-xs font-semibold leading-relaxed text-[#183153]">
                {nama}
              </p>
              <p
                className={`mt-2 text-[10px] font-semibold ${
                  aktif
                    ? "text-[#119B96]"
                    : selesai
                    ? "text-emerald-600"
                    : "text-[#68788F]"
                }`}
              >
                {selesai
                  ? "Selesai"
                  : aktif
                  ? "Sedang Berjalan"
                  : status}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
