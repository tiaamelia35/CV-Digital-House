
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function DashboardOwner() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const activities = [
    {
      name: "Andi Pratama",
      role: "Marketing",
      color: "bg-blue-100 text-blue-800",
      activity: "Membuat pesanan ORD-2026-0142",
      time: "14 Des, 09:42",
    },
    {
      name: "Dewi Lestari",
      role: "Desain & Produksi",
      color: "bg-teal-100 text-teal-800",
      activity: "Menyetujui desain DSN-2026-089",
      time: "14 Des, 09:15",
    },
    {
      name: "Budi Hartono",
      role: "Keuangan",
      color: "bg-green-100 text-green-800",
      activity: "Mencatat pembayaran DP BYR-2026-210",
      time: "14 Des, 08:50",
    },
    {
      name: "Siti Rahmawati",
      role: "Marketing",
      color: "bg-blue-100 text-blue-800",
      activity: "Memperbarui data pelanggan PLG-018",
      time: "13 Des, 16:30",
    },
  ];

  const roleData = [
    { name: "Owner", total: 1, color: "bg-[#183153]" },
    { name: "Marketing", total: 4, color: "bg-[#2864A6]" },
    { name: "Desain dan Produksi", total: 4, color: "bg-[#16A6A1]" },
    { name: "Keuangan", total: 3, color: "bg-[#006A66]" },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">    
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Owner</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
  <Link
    to="/dashboard-owner"
    className="flex items-center gap-3 px-3 py-3 rounded bg-[#2864A6] text-white text-sm font-medium"
  >
    <span className="material-symbols-outlined">dashboard</span>
    Dashboard
  </Link>

  <Link
    to="/pengguna"
    className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10 text-sm"
  >
    <span className="material-symbols-outlined">manage_accounts</span>
    Mengelola Pengguna
  </Link>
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
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="font-semibold text-lg text-[#183153]">
              Dashboard Owner
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-2 text-gray-500">
                search
              </span>
              <input
                type="search"
                placeholder="Cari pengguna atau aktivitas..."
                className="pl-10 pr-3 py-2 w-64 border rounded text-sm"
              />
            </div>

            <button className="relative p-2">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#16A6A1]"></span>
            </button>

            <div className="flex items-center gap-2 border-l pl-4">
              <div className="w-9 h-9 rounded-full bg-[#183153] text-white flex items-center justify-center text-sm">
                RW
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">Rina Wijaya</p>
                <p className="text-xs text-gray-500">Owner</p>
              </div>
            </div>
          </div>
        </header>

        {/* Menu mobile */}
        {menuOpen && (
  <div className="lg:hidden bg-[#183153] text-white p-4 space-y-3">
    <Link to="/dashboard-owner" className="block">
      Dashboard
    </Link>
    <Link to="/pengguna" className="block">
      Mengelola Pengguna
    </Link>
    <Link to="/" className="block">
      Keluar
    </Link>
  </div>
)}

        <main className="max-w-7xl mx-auto p-4 lg:p-8 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Beranda</span>
            <span className="material-symbols-outlined text-base">chevron_right</span>
            <span className="text-[#183153] font-medium">Dashboard Owner</span>
          </div>

          {/* Kartu ringkasan */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <KpiCard
              title="Total Pengguna"
              total="12"
              description="Seluruh akun terdaftar"
              icon="group"
              iconStyle="bg-blue-100 text-blue-800"
            />
            <KpiCard
              title="Pengguna Aktif"
              total="10"
              description="Dapat mengakses sistem"
              icon="verified_user"
              iconStyle="bg-green-100 text-green-800"
            />
            <KpiCard
              title="Pengguna Nonaktif"
              total="2"
              description="Akses ditangguhkan"
              icon="person_off"
              iconStyle="bg-red-100 text-red-800"
            />

            <div className="bg-[#183153] text-white rounded-lg p-5 flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-semibold">Manajemen Pengguna</h2>
                <p className="text-sm text-blue-100 mt-2">
                  Tambah akun baru atau atur hak akses peran.
                </p>
              </div>
              <button
  onClick={() => navigate("/pengguna")}
  className="bg-[#16A6A1] text-white rounded px-3 py-2 text-sm font-medium flex items-center justify-center gap-2"
>
  Buka Manajemen Pengguna
  <span className="material-symbols-outlined text-lg">
    arrow_forward
  </span>
</button>
            </div>
          </section>

          {/* Ringkasan jabatan dan aktivitas */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-5 bg-white rounded-lg border border-[#D3DCE8] p-6">
              <h2 className="font-semibold text-[#183153]">
                Akun Berdasarkan Jabatan
              </h2>
              <p className="text-sm text-gray-500 mt-1 mb-6">
                Distribusi 4 peran utama sistem
              </p>

              <div className="space-y-5">
                {roleData.map((role) => (
                  <div key={role.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{role.name}</span>
                      <span className="font-medium">{role.total} akun</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${role.color} rounded-full`}
                        style={{ width: `${(role.total / 12) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-7 bg-white rounded-lg border border-[#D3DCE8] overflow-hidden">
              <div className="p-6 border-b border-[#D3DCE8] flex justify-between items-center">
                <div>
                  <h2 className="font-semibold text-[#183153]">
                    Aktivitas Pengguna Terbaru
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Riwayat akses dan tindakan terkini
                  </p>
                </div>
                <button className="text-sm text-[#2864A6] hover:underline">
                  Lihat Semua
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#EFF2F7] text-gray-600">
                    <tr>
                      <th className="p-3">Pengguna</th>
                      <th className="p-3">Jabatan</th>
                      <th className="p-3">Aktivitas</th>
                      <th className="p-3">Waktu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activities.map((item, index) => (
                      <tr key={index} className="border-t hover:bg-gray-50">
                        <td className="p-3 font-medium whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs ${item.color}`}>
                            {item.role}
                          </span>
                        </td>
                        <td className="p-3 text-gray-600 min-w-48">
                          {item.activity}
                        </td>
                        <td className="p-3 text-gray-500 whitespace-nowrap">
                          {item.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function KpiCard({ title, total, description, icon, iconStyle }) {
  return (
    <div className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-5 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{title}</span>
        <span className={`w-9 h-9 rounded flex items-center justify-center ${iconStyle}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold text-[#183153]">{total}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>
    </div>
  );
}

export default DashboardOwner;
