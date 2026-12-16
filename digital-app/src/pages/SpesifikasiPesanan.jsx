
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const namaTahapan = [
  "Spesifikasi Pesanan",
  "Referensi Desain",
  "Pemeriksaan Pelanggan",
  "Hasil Persetujuan",
  "Disetujui / Revisi",
];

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

function ambilProgres() {
  try {
    const data = JSON.parse(
      localStorage.getItem("progresPersetujuanDesain") || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function simpanProgres(data) {
  localStorage.setItem(
    "progresPersetujuanDesain",
    JSON.stringify(data)
  );
}

function ambilNomorPesanan(item) {
  return item.nomor || item.nomorPesanan || item.noPesanan || "-";
}

function formatTanggal(tanggal) {
  if (!tanggal) return "-";

  return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function SpesifikasiPesanan() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [pesanan, setPesanan] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);
  const [progres, setProgres] = useState([]);
  const [pesananDipilih, setPesananDipilih] = useState(null);

  useEffect(() => {
    try {
      const dataPesanan = JSON.parse(
        localStorage.getItem("dataPesanan") || "[]"
      );

      const dataPelanggan = JSON.parse(
        localStorage.getItem("dataPelanggan") || "[]"
      );

      let dataProgres = ambilProgres();

      dataPesanan.forEach((item) => {
        const nomor = ambilNomorPesanan(item);

        const sudahAda = dataProgres.some(
          (data) => data.nomorPesanan === nomor
        );

        if (!sudahAda && nomor !== "-") {
          dataProgres.push(buatProgresAwal(nomor));
        }
      });

      simpanProgres(dataProgres);

      setPesanan(dataPesanan);
      setPelanggan(dataPelanggan);

      const nomorDariUrl = searchParams.get("pesanan");

      if (nomorDariUrl) {
        const ditemukan = dataPesanan.find(
          (item) => ambilNomorPesanan(item) === nomorDariUrl
        );

        if (ditemukan) {
          setPesananDipilih(ditemukan);

          const progresPesanan = dataProgres.find(
            (data) => data.nomorPesanan === nomorDariUrl
          );

          if (
            progresPesanan &&
            progresPesanan.tahapAktif === 1 &&
            progresPesanan.tahapan?.[0]?.status !== "Selesai"
          ) {
            progresPesanan.status = "Sedang Berjalan";
            progresPesanan.tahapan[0].status = "Sedang Berjalan";

            simpanProgres(dataProgres);
          }
        }
      }

      setProgres([...dataProgres]);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setPesanan([]);
      setPelanggan([]);
      setProgres([]);
    }
  }, [searchParams]);

  function namaPelanggan(id) {
    const ditemukan = pelanggan.find(
      (item) =>
        item.id === id ||
        item.idPelanggan === id ||
        item.kodePelanggan === id
    );

    return ditemukan
      ? ditemukan.nama ||
          ditemukan.namaPelanggan ||
          ditemukan.namaPerusahaan ||
          ditemukan.instansi ||
          ditemukan.namaInstansi ||
          id
      : id || "-";
  }

  function ambilProgresPesanan(nomor) {
    return progres.find((item) => item.nomorPesanan === nomor);
  }

  const pesananBelumDiproses = pesanan.filter((item) => {
    const nomor = ambilNomorPesanan(item);
    const dataProgres = ambilProgresPesanan(nomor);

    return (
      dataProgres &&
      dataProgres.tahapAktif === 1 &&
      dataProgres.tahapan?.[0]?.status !== "Selesai"
    );
  });

  function pilihPesanan(item) {
    setPesananDipilih(item);

    const nomor = ambilNomorPesanan(item);
    const dataProgres = ambilProgres();

    const index = dataProgres.findIndex(
      (data) => data.nomorPesanan === nomor
    );

    if (
      index !== -1 &&
      dataProgres[index].tahapAktif === 1 &&
      dataProgres[index].tahapan?.[0]?.status !== "Selesai"
    ) {
      dataProgres[index].status = "Sedang Berjalan";
      dataProgres[index].tahapan[0].status = "Sedang Berjalan";

      simpanProgres(dataProgres);
      setProgres([...dataProgres]);
    }
  }

  function totalJumlah(item) {
    return (item.produk || []).reduce(
      (total, produk) => total + Number(produk.jumlah || 0),
      0
    );
  }

  function totalHarga(item) {
    return (item.produk || []).reduce(
      (total, produk) =>
        total +
        Number(produk.jumlah || 0) * Number(produk.harga || 0),
      0
    );
  }

  function lanjutKeReferensiDesain() {
    if (!pesananDipilih) return;

    const nomor = ambilNomorPesanan(pesananDipilih);
    const dataProgres = ambilProgres();

    let index = dataProgres.findIndex(
      (data) => data.nomorPesanan === nomor
    );

    if (index === -1) {
      dataProgres.push(buatProgresAwal(nomor));
      index = dataProgres.length - 1;
    }

    const progresPesanan = dataProgres[index];

    if (progresPesanan.tahapAktif !== 1) {
      alert("Pesanan ini sudah melewati tahap spesifikasi.");
      return;
    }

    progresPesanan.tahapan[0].status = "Selesai";
    progresPesanan.tahapan[1].status = "Sedang Berjalan";
    progresPesanan.tahapAktif = 2;
    progresPesanan.status = "Sedang Berjalan";

    simpanProgres(dataProgres);
    setProgres([...dataProgres]);

    navigate(
      `/referensi-desain?pesanan=${encodeURIComponent(nomor)}`
    );
  }

  const nomorDipilih = pesananDipilih
    ? ambilNomorPesanan(pesananDipilih)
    : null;

  const progresDipilih = nomorDipilih
    ? ambilProgresPesanan(nomorDipilih)
    : null;

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-['Inter'] text-[#0B1C30]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 flex-col bg-[#183153] text-white lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-[#16A6A1] font-semibold">
            DH
          </div>

          <div>
            <p className="text-sm font-semibold">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Desain & Produksi</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menu Utama
          </p>

          <button
            onClick={() => navigate("/dashboard-desain-produksi")}
            className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm text-[#D5E3FF] transition hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl">
              dashboard
            </span>
            Dashboard
          </button>

          <button
            onClick={() => navigate("/persetujuan-desain")}
            className="flex w-full items-center gap-3 rounded bg-[#2864A6] px-3 py-2.5 text-left text-sm font-medium text-white"
          >
            <span className="material-symbols-outlined text-xl">
              palette
            </span>
            Persetujuan Desain
          </button>

          <button
            onClick={() => navigate("/barang")}
            className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm text-[#D5E3FF] transition hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl">
              inventory_2
            </span>
            Data Barang
          </button>

          <button
            onClick={() => navigate("/bahan")}
            className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm text-[#D5E3FF] transition hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl">
              layers
            </span>
            Data Bahan
          </button>

          <button
            onClick={() => navigate("/penerimaan-barang")}
            className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm text-[#D5E3FF] transition hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl">
              local_shipping
            </span>
            Penerimaan Barang
          </button>
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={() => navigate("/")}
            className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-left text-sm text-[#D5E3FF] transition hover:bg-white/10"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </button>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="min-h-screen lg:ml-64">
        {/* HEADER */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#D3DCE8] bg-white px-6">
          <div>
            <h1 className="text-lg font-semibold text-[#183153]">
              Mengelola Persetujuan Desain
            </h1>
            <p className="mt-0.5 text-xs text-[#68788F]">
              Kelola proses pemeriksaan dan persetujuan desain.
            </p>
          </div>

          <div className="flex items-center gap-3 border-l border-[#D3DCE8] pl-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#006A66] text-xs font-semibold text-white">
              DL
            </div>

            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#183153]">
                Dewi Lestari
              </p>
              <p className="text-xs text-[#38485D]">
                Desain & Produksi
              </p>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6">
          {/* BREADCRUMB */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#38485D]">
            <button
              onClick={() => navigate("/dashboard-desain-produksi")}
              className="hover:text-[#16A6A1]"
            >
              Dashboard
            </button>

            <span className="material-symbols-outlined text-base">
              chevron_right
            </span>

            <button
              onClick={() => navigate("/persetujuan-desain")}
              className="hover:text-[#16A6A1]"
            >
              Persetujuan Desain
            </button>

            <span className="material-symbols-outlined text-base">
              chevron_right
            </span>

            <span className="font-semibold text-[#183153]">
              Spesifikasi Pesanan
            </span>
          </div>

          {/* JUDUL */}
          <section className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16A6A1]">
                Tahap 1 dari 5
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#183153]">
                Alur Persetujuan Desain Produksi
              </h2>

              <p className="mt-2 text-sm text-[#68788F]">
                Periksa spesifikasi pesanan pelanggan sebelum melanjutkan ke proses desain.
              </p>
            </div>

            <button
              onClick={() => navigate("/persetujuan-desain")}
              className="flex items-center gap-2 rounded border border-[#D3DCE8] bg-white px-4 py-2.5 text-sm font-semibold text-[#38485D] transition hover:bg-[#F5F7FA]"
            >
              <span className="material-symbols-outlined text-lg">
                arrow_back
              </span>
              Kembali
            </button>
          </section>

          {/* PROGRESS LIMA TAHAP */}
          <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#183153]">
                  Tahapan Persetujuan Desain
                </h3>
                <p className="mt-1 text-xs text-[#68788F]">
                  Proses pemeriksaan desain dari awal hingga keputusan akhir.
                </p>
              </div>

              <span className="rounded-full bg-[#E6F6F5] px-3 py-1.5 text-xs font-semibold text-[#119B96]">
                Tahap 1 dari 5
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {namaTahapan.map((tahap, index) => {
                const statusTahap =
                  progresDipilih?.tahapan?.[index]?.status ||
                  (index === 4 ? "Belum Diputuskan" : "Belum Dimulai");

                const selesai = statusTahap === "Selesai";
                const berjalan = statusTahap === "Sedang Berjalan";

                return (
                  <div
                    key={tahap}
                    className={`rounded-lg border p-4 ${
                      berjalan
                        ? "border-[#16A6A1] bg-[#EAF8F7]"
                        : selesai
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-[#D3DCE8] bg-white"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                          berjalan
                            ? "bg-[#16A6A1] text-white"
                            : selesai
                            ? "bg-emerald-500 text-white"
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

                      {berjalan && (
                        <span className="h-2 w-2 rounded-full bg-[#16A6A1]" />
                      )}
                    </div>

                    <p className="min-h-10 text-xs font-semibold leading-relaxed text-[#183153]">
                      {tahap}
                    </p>

                    <p
                      className={`mt-2 text-[10px] font-semibold ${
                        berjalan
                          ? "text-[#119B96]"
                          : selesai
                          ? "text-emerald-600"
                          : "text-[#68788F]"
                      }`}
                    >
                      {statusTahap}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* KONTEN PESANAN */}
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
            {/* DAFTAR PESANAN */}
            <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm">
              <div className="mb-5">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-xl text-[#16A6A1]">
                    assignment
                  </span>

                  <h3 className="font-semibold text-[#183153]">
                    Pesanan Tahap Spesifikasi
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#68788F]">
                  Pilih pesanan Marketing untuk melihat detail spesifikasinya.
                </p>
              </div>

              <div className="space-y-3">
                {pesananBelumDiproses.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-[#D3DCE8] p-6 text-center">
                    <span className="material-symbols-outlined text-3xl text-[#9AA9BB]">
                      inbox
                    </span>

                    <p className="mt-2 text-sm font-medium text-[#38485D]">
                      Tidak ada pesanan
                    </p>

                    <p className="mt-1 text-xs text-[#68788F]">
                      Semua pesanan telah melewati tahap spesifikasi.
                    </p>
                  </div>
                ) : (
                  pesananBelumDiproses.map((item) => {
                    const nomor = ambilNomorPesanan(item);
                    const dataProgres = ambilProgresPesanan(nomor);

                    return (
                      <button
                        key={nomor}
                        onClick={() => pilihPesanan(item)}
                        className={`w-full rounded-lg border p-4 text-left transition ${
                          nomorDipilih === nomor
                            ? "border-[#16A6A1] bg-[#F0FAF9]"
                            : "border-[#D3DCE8] hover:border-[#16A6A1] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#183153]">
                              {nomor}
                            </p>

                            <p className="mt-1 text-xs text-[#68788F]">
                              {namaPelanggan(item.pelanggan)}
                            </p>
                          </div>

                          <span className="material-symbols-outlined text-lg text-[#16A6A1]">
                            description
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#E8EDF3] pt-3">
                          <span className="text-[10px] text-[#68788F]">
                            Status pemeriksaan
                          </span>

                          <span className="text-[10px] font-semibold text-[#119B96]">
                            {dataProgres?.tahapan?.[0]?.status || "Belum Dimulai"}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </section>

            {/* DETAIL SPESIFIKASI */}
            <section className="rounded-lg border border-[#D3DCE8] bg-white p-5 shadow-sm lg:p-6 xl:col-span-2">
              {!pesananDipilih ? (
                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F1F4F8]">
                    <span className="material-symbols-outlined text-3xl text-[#9AA9BB]">
                      description
                    </span>
                  </div>

                  <h3 className="mt-4 font-semibold text-[#183153]">
                    Belum Ada Pesanan Dipilih
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#68788F]">
                    Pilih salah satu pesanan di sebelah kiri untuk melihat informasi dan spesifikasi pesanan pelanggan.
                  </p>
                </div>
              ) : (
                <>
                  {/* HEADER DETAIL */}
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#E8EDF3] pb-5">
                    <div>
                      <p className="text-xs font-medium text-[#68788F]">
                        Detail Spesifikasi Pesanan
                      </p>

                      <h3 className="mt-2 text-xl font-semibold text-[#183153]">
                        {nomorDipilih}
                      </h3>

                      <p className="mt-1 text-xs text-[#68788F]">
                        {namaPelanggan(pesananDipilih.pelanggan)}
                      </p>
                    </div>

                    <span className="flex items-center gap-1.5 rounded-full bg-[#EAF8F7] px-3 py-2 text-[10px] font-semibold text-[#119B96]">
                      <span className="material-symbols-outlined text-sm">
                        verified
                      </span>
                      Data dari Marketing
                    </span>
                  </div>

                  {/* INFORMASI PESANAN */}
                  <div className="mb-8">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-[#16A6A1]">
                        receipt_long
                      </span>

                      <h4 className="text-sm font-semibold text-[#183153]">
                        Informasi Pesanan
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-x-6 gap-y-5 rounded-lg bg-[#F5F7FA] p-5 sm:grid-cols-2">
                      {[
                        ["Nomor Pesanan", nomorDipilih],
                        ["Nama Pelanggan", namaPelanggan(pesananDipilih.pelanggan)],
                        ["ID Pelanggan", pesananDipilih.pelanggan],
                        ["ID Pengguna", pesananDipilih.pengguna],
                        ["Tanggal Pesanan", formatTanggal(pesananDipilih.tanggal)],
                        ["Estimasi Selesai", formatTanggal(pesananDipilih.estimasi)],
                        ["Nomor PO", pesananDipilih.po],
                        ["Status Pesanan", pesananDipilih.status],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="text-[11px] text-[#68788F]">
                            {label}
                          </p>

                          <p className="mt-1 text-sm font-medium text-[#183153]">
                            {value || "-"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RINCIAN PRODUK */}
                  <div className="mb-8">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-[#16A6A1]">
                        inventory_2
                      </span>

                      <h4 className="text-sm font-semibold text-[#183153]">
                        Rincian Produk
                      </h4>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-[#D3DCE8]">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#F5F7FA] text-[#68788F]">
                          <tr>
                            <th className="whitespace-nowrap p-4 font-semibold">
                              Nama Barang
                            </th>
                            <th className="whitespace-nowrap p-4 font-semibold">
                              Jumlah
                            </th>
                            <th className="whitespace-nowrap p-4 font-semibold">
                              Harga Satuan
                            </th>
                            <th className="whitespace-nowrap p-4 font-semibold">
                              Subtotal
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {(pesananDipilih.produk || []).map((produk, index) => (
                            <tr key={index} className="border-t border-[#E8EDF3]">
                              <td className="p-4 font-medium text-[#183153]">
                                {produk.barang || "-"}
                              </td>

                              <td className="whitespace-nowrap p-4 text-[#38485D]">
                                {produk.jumlah || 0} Pcs
                              </td>

                              <td className="whitespace-nowrap p-4 text-[#38485D]">
                                {formatRupiah(produk.harga)}
                              </td>

                              <td className="whitespace-nowrap p-4 font-semibold text-[#183153]">
                                {formatRupiah(
                                  Number(produk.jumlah || 0) *
                                    Number(produk.harga || 0)
                                )}
                              </td>
                            </tr>
                          ))}

                          {(!pesananDipilih.produk ||
                            pesananDipilih.produk.length === 0) && (
                            <tr>
                              <td
                                colSpan="4"
                                className="p-5 text-center text-[#68788F]"
                              >
                                Belum ada rincian produk.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-lg bg-[#F5F7FA] p-4">
                        <p className="text-xs text-[#68788F]">
                          Total Jumlah Produk
                        </p>

                        <p className="mt-2 text-lg font-semibold text-[#183153]">
                          {totalJumlah(pesananDipilih)} Pcs
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#EAF8F7] p-4">
                        <p className="text-xs text-[#38485D]">
                          Total Tagihan
                        </p>

                        <p className="mt-2 text-lg font-semibold text-[#119B96]">
                          {formatRupiah(totalHarga(pesananDipilih))}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SPESIFIKASI PRODUK */}
                  <div className="mb-8">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-[#16A6A1]">
                        design_services
                      </span>

                      <h4 className="text-sm font-semibold text-[#183153]">
                        Spesifikasi Produk
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        ["Jenis Produk", pesananDipilih.jenis],
                        ["Bahan", pesananDipilih.bahan],
                        ["Ukuran", pesananDipilih.ukuran],
                        ["Warna", pesananDipilih.warna],
                        ["Detail Logo", pesananDipilih.logo],
                        ["Spesifikasi Desain", pesananDipilih.desain],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-lg border border-[#D3DCE8] p-4"
                        >
                          <p className="text-[11px] text-[#68788F]">
                            {label}
                          </p>

                          <p className="mt-2 text-sm font-medium leading-relaxed text-[#183153]">
                            {value || "-"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CATATAN */}
                  <div className="mb-8">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-[#16A6A1]">
                        sticky_note_2
                      </span>

                      <h4 className="text-sm font-semibold text-[#183153]">
                        Catatan Tambahan
                      </h4>
                    </div>

                    <p className="rounded-lg bg-[#F5F7FA] p-4 text-sm leading-relaxed text-[#38485D]">
                      {pesananDipilih.catatan ||
                        "Tidak ada catatan tambahan."}
                    </p>
                  </div>

                  {/* TOMBOL LANJUT */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EDF3] pt-5">
                    <p className="text-xs text-[#68788F]">
                      Pastikan spesifikasi pesanan sudah sesuai.
                    </p>

                    <button
                      onClick={lanjutKeReferensiDesain}
                      disabled={progresDipilih?.tahapAktif !== 1}
                      className="flex items-center gap-2 rounded bg-[#183153] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2864A6] disabled:cursor-not-allowed disabled:bg-slate-400"
                    >
                      {progresDipilih?.tahapAktif !== 1
                        ? "Tahap Spesifikasi Selesai"
                        : "Lanjut ke Referensi Desain"}

                      <span className="material-symbols-outlined text-lg">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SpesifikasiPesanan;
