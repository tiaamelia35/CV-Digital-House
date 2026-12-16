
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("marketing");
  const [username, setUsername] = useState("andi.marketing");
  const [password, setPassword] = useState("digitalhouse2026");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const users = {
    marketing: "andi.marketing",
    owner: "rina.owner",
    desain: "dewi.produksi",
    keuangan: "budi.keuangan",
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);
    setUsername(users[selectedRole]);
    setError("");
  };

  

const handleLogin = (e) => {
  e.preventDefault();

  if (!username || !password) {
    alert("Username dan password harus diisi!");
    return;
  }

  // Arahkan pengguna berdasarkan username
  if (username.toLowerCase() === "andi.marketing") {
    navigate("/dashboard-marketing");
  } else if (username.toLowerCase() === "rina.owner") {
    navigate("/dashboard-owner");
  } else if (username.toLowerCase() === "dewi.produksi") {
    navigate("/dashboard-desain-produksi");
  } else if (username.toLowerCase() === "budi.keuangan") {
    navigate("/dashboard-keuangan");
  } else {
    alert("Username tidak dikenali!");
  }
};



  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F5F7FA] text-[#0B1C30]">

      {/* Bagian kiri */}
      <section className="hidden lg:flex lg:col-span-6 bg-[#183153] text-white p-8 flex-col justify-between">
        <div className="flex items-center gap-3">
          <div>
            <p className="font-semibold">CV Digital House</p>
            <p className="text-sm text-blue-100">
              Sistem Administrasi Internal
            </p>
          </div>
        </div>

        <div className="my-auto py-8 flex flex-col gap-6 max-w-lg mx-auto">
          <div className="rounded-lg overflow-hidden bg-white/10 h-72 flex items-center justify-center">
            <img
              src="/digital-house-illustration.webp"
              alt="Ilustrasi ruang kerja Digital House"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">
              Kelola Pesanan, Persetujuan Desain, Stok & Keuangan Terpadu
            </h2>

            <p className="text-sm text-blue-100 leading-relaxed">
              Platform internal CV Digital House untuk koordinasi data
              pelanggan, alur persetujuan desain produksi, pengadaan bahan,
              penerimaan barang, hingga pencatatan pembayaran.
            </p>
          </div>
        </div>

        <p className="text-xs text-blue-100">
          © 2026 CV Digital House. Khusus Penggunaan Internal Karyawan.
        </p>
      </section>

      {/* Bagian kanan */}
      <main className="lg:col-span-6 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-8 flex flex-col gap-6">

          {/* Logo untuk tampilan mobile */}
          <div className="flex items-center gap-3 lg:hidden">
            <div>
              <p className="font-semibold text-[#183153]">
                CV Digital House
              </p>
              <p className="text-xs text-gray-500">
                Administrasi Internal
              </p>
            </div>
          </div>

          <header>
            <h1 className="text-2xl font-bold text-[#183153]">
              Selamat Datang di Digital House
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              Sistem Manajemen Pesanan dan Stok
            </p>
          </header>

          {error && (
            <div className="rounded border border-red-300 bg-red-50 text-red-700 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">

            {/* Pilihan peran */}
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">
                Simulasi Masuk Sebagai Peran
              </span>

              <select
                value={role}
                onChange={handleRoleChange}
                className="w-full rounded border border-gray-300 bg-gray-50 px-3 py-3 text-sm"
              >
                <option value="marketing">Marketing — Andi Pratama</option>
                <option value="owner">Owner — Rina Wijaya</option>
                <option value="desain">Desain dan Produksi — Dewi Lestari</option>
                <option value="keuangan">Keuangan — Budi Hartono</option>
              </select>
            </label>

            {/* Username */}
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Username</span>

              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-3 text-gray-500">
                  person
                </span>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full rounded border border-gray-300 px-10 py-3 text-sm"
                />
              </div>
            </label>

            {/* Password */}
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Kata Sandi</span>

              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-3 text-gray-500">
                  lock
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded border border-gray-300 px-10 py-3 pr-12 text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-500"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </label>

            {/* Ingat saya */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" defaultChecked />
                Ingat saya
              </label>

              <span className="text-gray-500">Akses Internal</span>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded bg-[#183153] px-4 py-3 text-white hover:bg-[#2864A6] transition"
            >
              <span>Masuk ke Sistem</span>
              <span className="material-symbols-outlined text-lg">
                login
              </span>
            </button>
          </form>

          <footer className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 mb-3">
              Tautan cepat dashboard per peran:
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              {["Owner", "Marketing", "Desain & Produksi", "Keuangan"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-gray-100 px-3 py-2 text-[#183153]"
                >
                  {item}
                </span>
              ))}
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Login;
