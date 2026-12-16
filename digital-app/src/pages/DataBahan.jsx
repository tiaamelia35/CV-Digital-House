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
      <aside className="sidebar">
        <div>
          <div className="sidebar-brand">
            <h2>CV Digital House</h2>
            <p>Desain &amp; Produksi</p>
          </div>

          <nav className="sidebar-menu">
            <Link to="/dashboard-desain-produksi" className="menu-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
              <span>Dashboard</span>
            </Link>

            <Link to="/persetujuan-desain" className="menu-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
              </svg>
              <span>Persetujuan Desain</span>
            </Link>

            <Link to="/barang" className="menu-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
              <span>Data Barang</span>
            </Link>

            <Link to="/bahan" className="menu-item active">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <span>Data Bahan</span>
            </Link>

            <Link to="/penerimaan-barang" className="menu-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
              <span>Penerimaan Barang</span>
            </Link>
          </nav>
        </div>

        <div className="sidebar-footer">
          <button onClick={() => navigate("/")} className="logout-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Keluar</span>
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
                    <th>Stok Bahan</th>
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
                              onClick={() => alert(`Fitur Ubah untuk ${item.id}`)}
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