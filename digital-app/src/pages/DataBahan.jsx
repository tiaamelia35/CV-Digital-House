import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./DataBahan.css";

const initialDataBahan = [
  {
    id: "BHN-001",
    nama: "Kertas Art Carton 260gsm",
    jenis: "Kertas Cetak",
    warna: "Putih",
    satuan: "Rim",
    stok: 12,
    harga: 380000,
  },
  {
    id: "BHN-002",
    nama: "Tinta Cyan Eco-Solvent",
    jenis: "Tinta",
    warna: "Cyan",
    satuan: "Botol 1L",
    stok: 28,
    harga: 425000,
  },
];

function DataBahan() {
  const navigate = useNavigate();

  const [bahanList, setBahanList] = useState(() => {
    const saved = localStorage.getItem("dataBahanList");
    return saved ? JSON.parse(saved) : initialDataBahan;
  });

  const [searchTerm, setSearchTerm] = useState("");

  // Filter berdasarkan nama atau jenis bahan
  const filteredBahan = bahanList.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.jenis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format angka ke Rupiah (Rp 380.000)
  const formatRupiah = (angka) => {
    return "Rp " + Number(angka).toLocaleString("id-ID");
  };

  // Fungsi hapus baris
  const handleDelete = (id) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus bahan ${id}?`)) {
      const updated = bahanList.filter((item) => item.id !== id);
      setBahanList(updated);
      localStorage.setItem("dataBahanList", JSON.stringify(updated));
    }
  };

  return (
    <div className="layout-container">
      {/* SIDEBAR */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#183153] text-white lg:flex">
        <div className="flex h-16 items-center border-b border-white/10 px-6">
          <div>
            <p className="text-sm font-semibold">CV Digital House</p>
            <p className="text-xs text-[#D5E3FF]">Desain &amp; Produksi</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1.5 p-4">
          {[
            ["dashboard", "Dashboard", "/dashboard-desain-produksi", false],
            ["palette", "Persetujuan Desain", "/persetujuan-desain", false],
            ["inventory_2", "Data Barang", "/barang", false],
            ["layers", "Data Bahan", "/bahan", true],
            ["local_shipping", "Penerimaan Barang", "/penerimaan-barang", false],
          ].map(([icon, label, to, active]) => (
            <Link
              key={label}
              to={to}
              className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium ${
                active
                  ? "bg-[#2864A6] text-white"
                  : "text-[#D5E3FF] hover:bg-white/10"
              }`}
            >
              <span className="material-symbols-outlined text-xl">{icon}</span>
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 rounded px-3 py-2 text-sm text-[#D5E3FF] hover:bg-white/10"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="main-wrapper">
        {/* TOP HEADER */}
        <header className="top-header">
          <h1 className="page-title">Mengelola Data Bahan</h1>

          <div className="user-profile">
            <div className="divider-vertical"></div>
            <div className="avatar">DL</div>
            <div className="user-info">
              <span className="user-name">Dewi Lestari</span>
              <span className="user-role">Desain &amp; Produksi</span>
            </div>
          </div>
        </header>

        {/* CONTENT BODY */}
        <main className="content-area">
          {/* Breadcrumb & Action Button */}
          <div className="sub-header">
            <div className="breadcrumb">
              <Link to="/dashboard-desain-produksi" className="breadcrumb-link">
                Dashboard
              </Link>
              <span className="breadcrumb-sep">&rsaquo;</span>
              <span className="breadcrumb-current">Data Bahan</span>
            </div>

            <button
              className="btn-primary"
              onClick={() => navigate("/bahan/tambah")}
            >
              <span>+</span> Tambah Bahan
            </button>
          </div>

          {/* TABLE CARD */}
          <div className="table-card">
            {/* Search Box */}
            <div className="search-section">
              <div className="search-input-wrapper">
                <svg
                  className="search-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Cari nama atau jenis bahan..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Data Table */}
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID Bahan</th>
                    <th>Nama Bahan</th>
                    <th>Jenis Bahan</th>
                    <th>Warna</th>
                    <th>Satuan</th>
                    <th>Persediaan Bahan</th>
                    <th>Indikator</th>
                    <th>Harga Bahan</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBahan.length > 0 ? (
                    filteredBahan.map((item) => {
                      const isMenipis = Number(item.stok) <= 15;
                      return (
                        <tr key={item.id}>
                          <td className="font-semibold text-navy">{item.id}</td>
                          <td className="font-medium text-dark">{item.nama}</td>
                          <td className="text-muted">{item.jenis}</td>
                          <td className="text-muted">{item.warna}</td>
                          <td className="text-muted">{item.satuan}</td>
                          <td className="font-semibold text-dark">{item.stok}</td>
                          <td>
                            <span
                              className={`badge ${
                                isMenipis ? "badge-danger" : "badge-success"
                              }`}
                            >
                              {isMenipis ? "Stok Menipis" : "Stok Aman"}
                            </span>
                          </td>
                          <td className="text-dark">{formatRupiah(item.harga)}</td>
                          <td className="action-cell">
                            <button
                              type="button"
                              className="btn-action edit"
                              onClick={() =>
                                navigate(
                                  `/bahan/tambah?id=${encodeURIComponent(item.id)}`
                                )
                              }
                            >
                              Ubah
                            </button>
                            <button
                              type="button"
                              className="btn-action delete"
                              onClick={() => handleDelete(item.id)}
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="9" className="empty-state">
                        Data bahan tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DataBahan;