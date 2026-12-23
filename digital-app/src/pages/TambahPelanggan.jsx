
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function TambahPelanggan() {
  const navigate = useNavigate();

  const [kategori, setKategori] = useState("Perusahaan");
  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [instansi, setInstansi] = useState("");
  const [kota, setKota] = useState("");
  const [kecamatan, setKecamatan] = useState("");
  const [alamat, setAlamat] = useState("");
  const [error, setError] = useState("");
  const [berhasil, setBerhasil] = useState(false);

  const pelangganTersimpan = JSON.parse(
    localStorage.getItem("dataPelanggan") || "[]"
  );
  const daftarPelanggan = Array.isArray(pelangganTersimpan)
    ? pelangganTersimpan
    : [];
  const nomorTerakhir = Math.max(
    4,
    ...daftarPelanggan.map((item) =>
      Number(String(item.id || "").split("-")[1]) || 0
    )
  );
  const idPelanggan = `PLG-${String(nomorTerakhir + 1).padStart(3, "0")}`;

  const handleSimpan = (e) => {
    e.preventDefault();

    if (
      !nama.trim() ||
      !telepon.trim() ||
      !kota.trim() ||
      !kecamatan.trim() ||
      !alamat.trim()
    ) {
      setError("Silakan lengkapi kolom yang wajib diisi.");
      setBerhasil(false);
      return;
    }

    const dataLama = JSON.parse(
      localStorage.getItem("dataPelanggan") || "[]"
    );

    const pelangganBaru = {
      id: idPelanggan,
      nama,
      telepon,
      kategori,
      instansi:
        instansi ||
        (kategori === "Perorangan"
          ? "Pelanggan Perorangan"
          : "-"),
      kota,
      kecamatan,
      alamat,
    };

    localStorage.setItem(
      "dataPelanggan",
      JSON.stringify([...dataLama, pelangganBaru])
    );

    setError("");
    setBerhasil(true);
  };

  const previewNama = nama.trim() || "Arif Budiman";
  const previewInstansi =
    instansi.trim() ||
    (kategori === "Perorangan"
      ? "Pelanggan Perorangan"
      : "PT Sejahtera Mandiri");
  const previewTelepon = telepon.trim() || "0812-9988-7766";
  const previewAlamat = alamat.trim() || "Jl. Arif Rahman Hakim No. 102";
  const previewKecamatan = kecamatan.trim() || "Sukolilo";
  const previewKota = kota.trim() || "Surabaya";

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">

      {/* SIDEBAR */}
      <aside className="hidden lg:flex lg:w-64 flex-col bg-[#183153] text-white min-h-screen shrink-0">

        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">

          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Panel Marketing</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <Link
            to="/dashboard-marketing"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10 hover:text-white text-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              dashboard
            </span>
            Dashboard
          </Link>

          <Link
            to="/pelanggan"
            className="flex items-center gap-3 px-3 py-2.5 rounded bg-[#2864A6] text-white text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">
              groups
            </span>
            Data Pelanggan
          </Link>

          <Link
            to="/pesanan"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10 hover:text-white text-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              receipt_long
            </span>
            Mengelola Pesanan
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 rounded text-[#D5E3FF] hover:bg-white/10 text-xs"
          >
            <span className="material-symbols-outlined text-[18px]">
              logout
            </span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* HEADER */}
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-6 flex items-center justify-between gap-4 sticky top-0 z-20 shrink-0">

          <div className="flex items-center gap-2">
            <Link
              to="/pelanggan"
              aria-label="Kembali ke Data Pelanggan"
              className="p-1.5 rounded text-[#38485D] hover:bg-[#EFF2F7] hover:text-[#183153]"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </Link>

            <h1 className="font-semibold text-lg text-[#183153]">
              Tambah Pelanggan Baru
            </h1>
          </div>

          <div className="flex items-center gap-2.5 pl-3 border-l border-[#D3DCE8]">
            <div className="w-8 h-8 rounded-full bg-[#2864A6] text-white flex items-center justify-center text-xs font-semibold">
              AP
            </div>

            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#0B1C30]">
                Andi Pratama
              </p>
              <p className="text-xs text-[#38485D]">Marketing</p>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto">

          {/* BREADCRUMB */}
          <div className="flex flex-wrap items-center justify-between gap-4">

            <nav className="flex items-center gap-2 text-xs text-[#38485D]">
              <Link
                to="/dashboard-marketing"
                className="hover:text-[#183153]"
              >
                Dashboard
              </Link>

              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>

              <Link to="/pelanggan" className="hover:text-[#183153]">
                Data Pelanggan
              </Link>

              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>

              <span className="font-semibold text-[#183153]">
                Tambah Pelanggan
              </span>
            </nav>

            <Link
              to="/pelanggan"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#D3DCE8] bg-white text-[#38485D] hover:bg-[#EFF2F7] text-xs font-medium"
            >
              <span className="material-symbols-outlined text-[16px]">
                arrow_back
              </span>
              Kembali ke Daftar Pelanggan
            </Link>
          </div>

          {/* ALERT ERROR */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#BA1A1A] bg-[#FEE2E2] text-[#690005] px-4 py-3 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">
                error
              </span>
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          {/* ALERT SUCCESS */}
          {berhasil && (
            <div
              role="status"
              className="rounded-xl border border-[#006D30] bg-[#DCFCE7] text-[#003916] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                <span className="text-sm font-medium">
                  Data berhasil disimpan. Pelanggan baru siap dibuatkan pesanan.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/pelanggan")}
                  className="text-xs font-semibold underline"
                >
                  Lihat Daftar
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/pesanan")}
                  className="px-3 py-1 rounded bg-[#183153] text-white text-xs font-medium"
                >
                  Buat Pesanan
                </button>
              </div>
            </div>
          )}

          {/* FORM AND PREVIEW */}
          <form
            onSubmit={handleSimpan}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >

            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 flex flex-col gap-6">

              {/* SECTION 1 */}
              <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">

                <div className="border-b border-[#D3DCE8] pb-3">
                  <h2 className="font-semibold text-base text-[#183153]">
                    1. Identitas &amp; Kategori Pelanggan
                  </h2>

                  <p className="text-xs text-[#38485D] mt-1">
                    Data pelanggan dicatat oleh tim Marketing (tanpa akun login pelanggan).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* ID */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      ID Pelanggan (Otomatis)
                    </span>

                    <input
                      type="text"
                      readOnly
                      value={idPelanggan}
                      className="w-full rounded border border-[#D3DCE8] bg-[#EFF2F7] px-3 py-2 text-[13px] text-[#183153]"
                      style={{ fontFamily: "'Spline Sans Mono', monospace" }}
                    />
                  </label>

                  {/* KATEGORI */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Kategori Pelanggan *
                    </span>

                    <select
                      value={kategori}
                      onChange={(e) => setKategori(e.target.value)}
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    >
                      <option value="Perusahaan">Perusahaan</option>
                      <option value="Instansi Pemerintah">Instansi Pemerintah</option>
                      <option value="UMKM / Toko">UMKM / Toko</option>
                      <option value="Perorangan">Perorangan</option>
                    </select>
                  </label>

                  {/* NAMA */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Nama Pelanggan *
                    </span>

                    <input
                      type="text"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Contoh: Arif Budiman"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                  {/* TELEPON */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Nomor Telepon *
                    </span>

                    <input
                      type="tel"
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                      placeholder="Contoh: 0812-9988-7766"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                  {/* INSTANSI */}
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Nama Instansi / Usaha
                    </span>

                    <input
                      type="text"
                      value={instansi}
                      onChange={(e) => setInstansi(e.target.value)}
                      placeholder="Contoh: PT Sejahtera Mandiri (opsional untuk perorangan)"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                </div>
              </section>

              {/* SECTION 2 */}
              <section className="bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4">

                <div className="border-b border-[#D3DCE8] pb-3">
                  <h2 className="font-semibold text-base text-[#183153]">
                    2. Alamat &amp; Wilayah
                  </h2>

                  <p className="text-xs text-[#38485D] mt-1">
                    Digunakan untuk administrasi penagihan dan pengiriman hasil cetak.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* KOTA */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Kota *
                    </span>

                    <input
                      type="text"
                      value={kota}
                      onChange={(e) => setKota(e.target.value)}
                      placeholder="Contoh: Surabaya"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                  {/* KECAMATAN */}
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Kecamatan *
                    </span>

                    <input
                      type="text"
                      value={kecamatan}
                      onChange={(e) => setKecamatan(e.target.value)}
                      placeholder="Contoh: Sukolilo"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                  {/* ALAMAT */}
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-xs font-medium text-[#0B1C30]">
                      Alamat Lengkap *
                    </span>

                    <textarea
                      rows="3"
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                      placeholder="Contoh: Jl. Arif Rahman Hakim No. 102, Keputih"
                      className="w-full rounded border border-[#D3DCE8] px-3 py-2 text-sm text-[#0B1C30] placeholder:text-[#68788F] focus:border-[#2864A6] focus:ring-2 focus:ring-[#2864A6] focus:outline-none"
                    />
                  </label>

                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap items-center justify-end gap-2 pt-4 border-t border-[#D3DCE8]">

                  <Link
                    to="/pelanggan"
                    className="px-4 py-2 rounded border border-[#D3DCE8] text-[#38485D] text-sm font-medium hover:bg-[#EFF2F7]"
                  >
                    Batal
                  </Link>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#183153] text-white text-sm font-medium hover:bg-[#2864A6] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      save
                    </span>
                    Simpan Pelanggan
                  </button>

                </div>
              </section>
            </div>

            {/* RIGHT COLUMN - PREVIEW */}
            <aside className="lg:col-span-5 bg-white rounded-xl border border-[#D3DCE8] shadow-sm p-6 flex flex-col gap-4 lg:sticky lg:top-24">

              <div className="flex items-center justify-between border-b border-[#D3DCE8] pb-3">

                <div>
                  <h2 className="font-semibold text-base text-[#183153]">
                    Ringkasan Data Pelanggan
                  </h2>

                  <p className="text-xs text-[#38485D] mt-1">
                    Pratinjau sebelum disimpan ke sistem
                  </p>
                </div>

                <span
                  className="text-[13px] text-[#183153] bg-[#EFF2F7] px-2.5 py-1 rounded"
                  style={{ fontFamily: "'Spline Sans Mono', monospace" }}
                >
                  {idPelanggan}
                </span>
              </div>

              <div className="flex flex-col gap-3">

                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-base text-[#0B1C30]">
                    {previewNama}
                  </p>

                  <span className="px-2.5 py-0.5 rounded-full bg-[#EBF1FF] text-[#00315D] text-xs font-medium">
                    {kategori}
                  </span>
                </div>

                <div className="p-3 rounded bg-[#EFF2F7] border border-[#D3DCE8] flex flex-col gap-2">

                  <div className="flex items-center gap-2 text-xs text-[#38485D]">
                    <span className="material-symbols-outlined text-[16px] text-[#183153]">
                      business
                    </span>
                    <span>{previewInstansi}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#38485D]">
                    <span className="material-symbols-outlined text-[16px] text-[#183153]">
                      call
                    </span>
                    <span>{previewTelepon}</span>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-[#38485D]">
                    <span className="material-symbols-outlined text-[16px] text-[#183153] mt-0.5">
                      location_on
                    </span>

                    <span>
                      {previewAlamat}, Kec. {previewKecamatan},{" "}
                      {previewKota}
                    </span>
                  </div>

                </div>
              </div>

              {/* INFO */}
              <div className="p-3 rounded bg-[#E0F7F6]/50 border border-[#D3DCE8] flex items-start gap-2.5">

                <span className="material-symbols-outlined text-[#006A66] text-[18px] mt-0.5">
                  info
                </span>

                <p className="text-xs text-[#38485D] leading-relaxed">
                  Setelah data pelanggan tersimpan, Marketing dapat langsung
                  memilih pelanggan ini saat membuat pesanan baru di modul{" "}
                  <strong>Mengelola Pesanan</strong>.
                </p>

              </div>
            </aside>
          </form>
        </main>
      </div>
    </div>
  );
}

export default TambahPelanggan;
