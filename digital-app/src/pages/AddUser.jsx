
import { useState } from "react";

const rolePermissions = {
  Marketing: [
    ["Dashboard Marketing", "Ringkasan pelanggan, pesanan baru, proses, dan menunggu desain"],
    ["Mengelola Data Pelanggan", "Tambah, ubah, lihat detail, dan hapus data pelanggan internal"],
    ["Mengelola Pesanan", "Buat pesanan baru, rincian produk, spesifikasi, dan pantau status"],
  ],
  "Desain dan Produksi": [
    ["Dashboard Desain & Produksi", "Ringkasan persetujuan desain dan stok barang/bahan kritis"],
    ["Mengelola Persetujuan Desain", "Unggah file desain, catat revisi, dan perbarui status ACC"],
    ["Mengelola Data Barang", "Kelola daftar produk jadi, harga satuan, dan stok barang"],
    ["Mengelola Data Bahan", "Kelola bahan baku produksi dan indikator stok menipis"],
    ["Mengelola Penerimaan Barang", "Catat fisik barang diterima dan perbarui stok produksi"],
  ],
  Keuangan: [
    ["Dashboard Keuangan", "Ringkasan tagihan, pembayaran diterima, dan pembelian"],
    ["Mengelola Data Supplier", "Kelola data pemasok bahan dan riwayat transaksi"],
    ["Mengelola Pembelian", "Buat transaksi pembelian (PO) ke supplier"],
    ["Mengelola Penerimaan Barang", "Pencatatan keuangan atas penerimaan barang pembelian"],
    ["Mengelola Pembayaran", "Catat pembayaran DP maupun pelunasan dan hitung sisa tagihan"],
  ],
  Owner: [
    ["Dashboard Owner", "Ringkasan total pengguna aktif/nonaktif dan aktivitas terkini"],
    ["Mengelola Pengguna", "Tambah akun, atur jabatan/role, dan aktif/nonaktifkan pengguna"],
  ],
};

function AddUser() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("Aktif");
  const [role, setRole] = useState("Marketing");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const savedUsers = JSON.parse(localStorage.getItem("digitalHouseUsers") || "[]");
  const nextNumber =
  Math.max(4, ...savedUsers.map((user) => Number(user.id.split("-")[1]) || 0)) + 1;

const nextId = `USR-${String(nextNumber).padStart(3, "0")}`;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !username.trim() || !password || !confirmPassword) {
      setError("Silakan lengkapi kolom yang wajib diisi.");
      return;
    }

    if (username.includes(" ")) {
      setError("Username tidak boleh mengandung spasi.");
      return;
    }

    if (password.length < 8) {
      setError("Kata sandi minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    if (savedUsers.some((user) => user.username === username.trim())) {
      setError("Username sudah digunakan. Silakan gunakan username lain.");
      return;
    }

    const newUser = {
      id: nextId,
      name: name.trim(),
      username: username.trim(),
      role,
      status,
    };

    localStorage.setItem(
      "digitalHouseUsers",
      JSON.stringify([...savedUsers, newUser])
    );

    window.location.href = "/pengguna";
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-9 h-9 rounded bg-[#16A6A1] flex items-center justify-center font-bold">
            DH
          </div>
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Owner</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a href="/" className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10 text-sm">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </a>
          <a href="/pengguna" className="flex items-center gap-3 px-3 py-3 rounded bg-[#2864A6] text-white text-sm font-medium">
            <span className="material-symbols-outlined">manage_accounts</span>
            Mengelola Pengguna
          </a>
        </nav>

        <div className="p-4 border-t border-white/10">
          <a href="/" className="flex items-center gap-3 px-3 py-2 text-blue-100 hover:bg-white/10 rounded text-sm">
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </a>
        </div>
      </aside>

      {/* Konten utama */}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <a href="/pengguna" className="p-1.5 rounded hover:bg-gray-100">
              <span className="material-symbols-outlined">arrow_back</span>
            </a>
            <h1 className="font-semibold text-lg text-[#183153]">
              Tambah Pengguna Baru
            </h1>
          </div>

          <div className="flex items-center gap-2.5 border-l pl-4">
            <div className="w-8 h-8 rounded-full bg-[#183153] text-white flex items-center justify-center text-sm">
              RW
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">Rina Wijaya</p>
              <p className="text-xs text-gray-500">Owner</p>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-4 lg:p-8 space-y-6">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <a href="/" className="hover:text-[#183153]">Dashboard</a>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <a href="/pengguna" className="hover:text-[#183153]">Mengelola Pengguna</a>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <span className="text-[#183153] font-medium">Tambah Pengguna</span>
            </nav>

            <a href="/pengguna" className="flex items-center gap-2 px-3 py-2 rounded border border-[#D3DCE8] bg-white text-sm hover:bg-gray-50">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Kembali ke Daftar Pengguna
            </a>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Form sebelah kiri */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-5 lg:p-6 space-y-5">
                <header className="border-b border-[#D3DCE8] pb-3">
                  <h2 className="font-semibold text-[#183153]">
                    1. Identitas & Kredensial Akun
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Informasi login karyawan internal CV Digital House.
                  </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">ID Pengguna (Otomatis)</span>
                    <input
                      readOnly
                      value={nextId}
                      className="rounded border border-gray-300 bg-gray-100 px-3 py-2 font-mono text-sm text-[#183153]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">Status Akun *</span>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="rounded border border-gray-300 px-3 py-2 text-sm"
                    >
                      <option value="Aktif">Aktif (Dapat langsung masuk)</option>
                      <option value="Nonaktif">Nonaktif (Ditangguhkan sementara)</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-sm font-medium">Nama Lengkap Pengguna *</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Siti Rahmawati"
                      className="rounded border border-gray-300 px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-sm font-medium">Username *</span>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-500 text-lg">
                        alternate_email
                      </span>
                      <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Contoh: siti.marketing"
                        className="w-full rounded border border-gray-300 pl-10 pr-3 py-2 font-mono text-sm"
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      Gunakan huruf kecil tanpa spasi (misal: nama.jabatan).
                    </span>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">Kata Sandi *</span>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimal 8 karakter"
                        className="w-full rounded border border-gray-300 px-3 py-2 pr-10 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-2 text-gray-500"
                        aria-label="Tampilkan kata sandi"
                      >
                        <span className="material-symbols-outlined text-lg">
                          {showPassword ? "visibility_off" : "visibility"}
                        </span>
                      </button>
                    </div>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">Konfirmasi Kata Sandi *</span>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi kata sandi"
                        className="w-full rounded border border-gray-300 px-3 py-2 pr-10 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2 top-2 text-gray-500"
                        aria-label="Tampilkan konfirmasi kata sandi"
                      >
                        <span className="material-symbols-outlined text-lg">
                          {showConfirmPassword ? "visibility_off" : "visibility"}
                        </span>
                      </button>
                    </div>
                  </label>
                </div>
              </section>

              {/* Pilihan role */}
              <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-5 lg:p-6 space-y-5">
                <header className="border-b border-[#D3DCE8] pb-3">
                  <h2 className="font-semibold text-[#183153]">
                    2. Jabatan / Role Pengguna
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Pilih satu peran utama untuk menentukan modul yang muncul setelah pengguna login.
                  </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    ["Marketing", "Data pelanggan & kelola pesanan"],
                    ["Desain dan Produksi", "Persetujuan desain, barang, bahan & terima"],
                    ["Keuangan", "Supplier, pembelian, terima & bayar"],
                    ["Owner", "Manajemen akun & hak akses pengguna"],
                  ].map(([value, description]) => (
                    <label
                      key={value}
                      className={`flex items-start gap-3 p-3 rounded border cursor-pointer ${
                        role === value
                          ? "border-[#2864A6] bg-blue-50"
                          : "border-[#D3DCE8] hover:border-[#2864A6]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={value}
                        checked={role === value}
                        onChange={() => setRole(value)}
                        className="mt-1 text-[#183153] focus:ring-[#2864A6]"
                      />
                      <div>
                        <p className="text-sm font-semibold">{value}</p>
                        <p className="text-xs text-gray-500 mt-1">{description}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {error && (
                  <div className="rounded border border-red-300 bg-red-50 text-red-700 px-4 py-3 text-sm">
                    <span className="material-symbols-outlined align-middle mr-1">error</span>
                    {error}
                  </div>
                )}

                <div className="flex justify-end gap-3 pt-4 border-t border-[#D3DCE8]">
                  <a href="/pengguna" className="px-4 py-2 rounded border border-gray-300 text-sm hover:bg-gray-50">
                    Batal
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#183153] text-white text-sm hover:bg-[#2864A6]"
                  >
                    <span className="material-symbols-outlined text-lg">save</span>
                    Simpan Pengguna
                  </button>
                </div>
              </section>
            </div>

            {/* Pratinjau hak akses */}
            <aside className="lg:col-span-5 bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-5 lg:p-6 flex flex-col gap-4 lg:sticky lg:top-24">
              <header className="flex items-center justify-between border-b border-[#D3DCE8] pb-3 gap-2">
                <div>
                  <h2 className="font-semibold text-[#183153]">
                    Pratinjau Hak Akses Modul
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Otomatis disesuaikan dengan jabatan terpilih
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">
                  {role}
                </span>
              </header>

              <div className="flex flex-col gap-3">
                {rolePermissions[role].map(([module, description]) => (
                  <div key={module} className="p-3 rounded border border-[#D3DCE8] flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-green-700 text-lg mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{module}</p>
                      <p className="text-xs text-gray-500 mt-1">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded bg-[#EFF2F7] border border-[#D3DCE8] flex items-start gap-2">
                <span className="material-symbols-outlined text-[#2864A6] text-lg">info</span>
                <p className="text-xs text-gray-600">
                  Setelah akun disimpan, pengguna hanya dapat melihat menu navigasi dan data yang sesuai dengan perannya.
                </p>
              </div>
            </aside>
          </form>
        </main>
      </div>
    </div>
  );
}

export default AddUser;
