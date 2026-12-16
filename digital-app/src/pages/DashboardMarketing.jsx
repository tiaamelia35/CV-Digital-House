
import { Link } from "react-router-dom";


function DashboardMarketing() {
  const stats = [
    {
      title: "Total Pelanggan",
      value: "64",
      icon: "groups",
      iconBg: "bg-[#D5E3FF]",
      iconColor: "text-[#183153]",
    },
    {
      title: "Total Pesanan",
      value: "148",
      icon: "receipt_long",
      iconBg: "bg-[#EBF1FF]",
      iconColor: "text-[#00315D]",
    },
    {
      title: "Pesanan Baru",
      value: "14",
      icon: "fiber_new",
      iconBg: "bg-[#EBF1FF]",
      iconColor: "text-[#2864A6]",
    },
    {
      title: "Menunggu Persetujuan Desain",
      value: "9",
      icon: "design_services",
      iconBg: "bg-[#FEF3C7]",
      iconColor: "text-[#B56100]",
    },
    {
      title: "Pesanan Dalam Proses",
      value: "23",
      icon: "precision_manufacturing",
      iconBg: "bg-[#E0F7F6]",
      iconColor: "text-[#006A66]",
    },
    {
      title: "Pesanan Selesai",
      value: "102",
      icon: "task_alt",
      iconBg: "bg-[#DCFCE7]",
      iconColor: "text-[#006D30]",
    },
  ];

  const orders = [
    {
      id: "ORD-2026-0142",
      customer: "PT Sinar Abadi",
      date: "14 Des 2026",
      deadline: "21 Des 2026",
      total: "Rp 12.500.000",
      status: "Menunggu Desain",
      statusStyle: "bg-[#FEF3C7] text-[#854D0E]",
    },
    {
      id: "ORD-2026-0141",
      customer: "CV Karya Nusantara",
      date: "13 Des 2026",
      deadline: "19 Des 2026",
      total: "Rp 7.800.000",
      status: "Dalam Proses",
      statusStyle: "bg-[#EBF1FF] text-[#2864A6]",
    },
    {
      id: "ORD-2026-0140",
      customer: "Dinas Pendidikan Kota",
      date: "12 Des 2026",
      deadline: "18 Des 2026",
      total: "Rp 18.250.000",
      status: "Selesai",
      statusStyle: "bg-[#DCFCE7] text-[#006D30]",
    },
    {
      id: "ORD-2026-0139",
      customer: "Kopi Kenangan Senja",
      date: "11 Des 2026",
      deadline: "16 Des 2026",
      total: "Rp 4.600.000",
      status: "Baru",
      statusStyle: "bg-[#E0F7F6] text-[#006A66]",
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Panel Marketing</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1.5">
          <Link
            to="/dashboard-marketing"
            className="flex items-center gap-3 px-3 py-2.5 rounded bg-[#2864A6] text-white text-sm font-medium"
          >
            <span className="material-symbols-outlined text-xl">dashboard</span>
            Dashboard
          </Link>

          <Link
            to="/pelanggan"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-[#D5E3FF] hover:bg-white/10 text-sm"
          >
            <span className="material-symbols-outlined text-xl">groups</span>
            Data Pelanggan
          </Link>

          <Link
  to="/pesanan"
  className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10"
>
  <span className="material-symbols-outlined">receipt_long</span>
  Mengelola Pesanan
</Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 rounded text-[#D5E3FF] hover:bg-white/10 text-sm"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Konten utama */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-4 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <h1 className="font-semibold text-lg text-[#183153]">
            Dashboard Marketing
          </h1>

          <div className="flex items-center gap-3 lg:gap-5">
            <div className="relative hidden md:block w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
                search
              </span>
              <input
                type="search"
                placeholder="Cari pelanggan, no. pesanan, atau PO..."
                className="w-full pl-9 pr-3 py-2 rounded border border-[#D3DCE8] bg-[#F5F7FA] text-sm focus:outline-none focus:border-[#2864A6]"
              />
            </div>

            <button
              type="button"
              aria-label="Notifikasi"
              className="relative p-2 rounded text-gray-600 hover:bg-gray-100"
            >
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#16A6A1]"></span>
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-[#D3DCE8]">
              <div className="w-8 h-8 rounded-full bg-[#2864A6] text-white flex items-center justify-center text-xs font-semibold">
                AP
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold">Andi Pratama</p>
                <p className="text-xs text-gray-500">Marketing</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 xl:p-8 flex flex-col gap-6 max-w-7xl w-full mx-auto">

          {/* Breadcrumb dan tombol aksi */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <span>Beranda</span>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <span className="text-[#183153] font-semibold">
                Dashboard Marketing
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/tambah-pelanggan"
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[#D3DCE8] bg-white text-[#183153] hover:bg-[#EFF2F7] text-sm font-medium"
              >
                <span className="material-symbols-outlined text-lg">person_add</span>
                Tambah Pelanggan
              </Link>

              <Link
  to="/pesanan"
  className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
>
  <span className="material-symbols-outlined text-xl">
    shopping_cart
  </span>
  Buat Pesanan
</Link>
            </div>
          </div>

          {/* KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <article
                key={stat.title}
                className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm p-5 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-2">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-[#183153] tabular-nums">
                    {stat.value}
                  </p>
                </div>

                <span className={`w-11 h-11 shrink-0 rounded flex items-center justify-center ${stat.iconBg} ${stat.iconColor}`}>
                  <span className="material-symbols-outlined text-[22px]">
                    {stat.icon}
                  </span>
                </span>
              </article>
            ))}
          </section>

          {/* Tabel pesanan terbaru */}
          <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm overflow-hidden">
            <header className="p-5 lg:p-6 border-b border-[#D3DCE8] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#183153]">
                  Pesanan Terbaru
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Pantauan status pesanan dan persetujuan desain terkini
                </p>
              </div>

              <span className="text-xs font-semibold text-gray-400">
                Semua Pesanan
              </span>
            </header>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[850px]">
                <thead className="bg-[#EFF2F7] border-b border-[#D3DCE8]">
                  <tr className="text-xs text-gray-600">
                    <th className="px-4 py-3 font-semibold">Nomor Pesanan</th>
                    <th className="px-4 py-3 font-semibold">Pelanggan</th>
                    <th className="px-4 py-3 font-semibold">Tanggal</th>
                    <th className="px-4 py-3 font-semibold">Estimasi Selesai</th>
                    <th className="px-4 py-3 font-semibold">Total Tagihan</th>
                    <th className="px-4 py-3 font-semibold">Status Pesanan</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#D3DCE8]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#F5F7FA]">
                      <td className="px-4 py-4 font-mono text-xs text-[#183153] whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="px-4 py-4 text-sm whitespace-nowrap">
                        {order.customer}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                        {order.date}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                        {order.deadline}
                      </td>
                      <td className="px-4 py-4 text-sm whitespace-nowrap">
                        {order.total}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${order.statusStyle}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default DashboardMarketing;
