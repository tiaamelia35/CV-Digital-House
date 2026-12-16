import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./PenerimaanBarang.css";

// Data master PO (Nomor Pembelian) untuk auto-fill Supplier & Nama Barang
const masterPembelian = [
  {
    nomorPO: "PO-2026-0054",
    supplier: "PT Kertas Jaya Makmur",
    namaBarang: "Kertas Art Carton 260gsm",
  },
  {
    nomorPO: "PO-2026-0055",
    supplier: "CV Tinta Warna Sejati",
    namaBarang: "Tinta Magenta Eco-Solvent",
  },
  {
    nomorPO: "PO-2026-0056",
    supplier: "PT Media Cetak Nusantara",
    namaBarang: "Vinyl Banner Flexi 280gsm",
  },
];

// Data awal tabel penerimaan barang
const initialPenerimaan = [
  {
    id: "TRM-2026-0048",
    nomorPO: "PO-2026-0053",
    supplier: "CV Tinta Warna Sejati",
    idPengguna: "USR-003",
    tanggal: "2026-12-12",
    namaBarang: "Tinta Cyan Eco-Solvent",
    keterangan: "Diterima lengkap, kondisi baik",
  },
];

function PenerimaanBarang() {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const formRef = useRef(null);

  const [penerimaanList, setPenerimaanList] = useState(() => {
    const saved = localStorage.getItem("dataPenerimaanList");
    return saved ? JSON.parse(saved) : initialPenerimaan;
  });

  // Hitung ID Penerimaan otomatis berikutnya (contoh: TRM-2026-0049)
  const generateNextId = (list) => {
    const lastNum = list.reduce((max, item) => {
      const parts = item.id.split("-");
      const num = parseInt(parts[parts.length - 1], 10);
      return !isNaN(num) && num > max ? num : max;
    }, 48);
    return `TRM-2026-${String(lastNum + 1).padStart(4, "0")}`;
  };

  const [formData, setFormData] = useState(() => ({
    id: generateNextId(penerimaanList),
    nomorPO: masterPembelian[0].nomorPO,
    supplier: masterPembelian[0].supplier,
    idPengguna: "USR-003",
    tanggal: "2026-12-14",
    namaBarang: masterPembelian[0].namaBarang,
    keterangan: "Barang diterima lengkap, kondisi baik dan sesuai pesanan pembelian.",
  }));

  // Format tanggal YYYY-MM-DD menjadi "12 Des 2026"
  const formatTanggalIndo = (dateStr) => {
    if (!dateStr) return "-";
    const bulanIndo = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
    ];
    const [year, month, day] = dateStr.split("-");
    if (!year || !month || !day) return dateStr;
    return `${parseInt(day, 10)} ${bulanIndo[parseInt(month, 10) - 1]} ${year}`;
  };

  // Saat dropdown Nomor Pembelian berubah, otomatis ubah Supplier & Nama Barang
  const handlePOChange = (e) => {
    const selectedPO = e.target.value;
    const found = masterPembelian.find((po) => po.nomorPO === selectedPO);
    setFormData((prev) => ({
      ...prev,
      nomorPO: selectedPO,
      supplier: found ? found.supplier : "",
      namaBarang: found ? found.namaBarang : "",
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nomorPO || !formData.tanggal) {
      alert("Nomor Pembelian dan Tanggal Penerimaan wajib diisi!");
      return;
    }

    const newEntry = { ...formData };
    const updatedList = [...penerimaanList, newEntry];
    setPenerimaanList(updatedList);
    localStorage.setItem("dataPenerimaanList", JSON.stringify(updatedList));

    // Reset ID ke nomor urut berikutnya
    setFormData((prev) => ({
      ...prev,
      id: generateNextId(updatedList),
    }));
  };

  return (
    <div className="layout-container penerimaan-page">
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

            <Link to="/bahan" className="menu-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <span>Data Bahan</span>
            </Link>

            <Link to="/penerimaan-barang" className="menu-item active">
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
          <h1 className="page-title">Mengelola Penerimaan Barang</h1>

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
          {/* Breadcrumb & Top Buttons */}
          <div className="sub-header">
            <div className="breadcrumb">
              <Link to="/dashboard-desain-produksi" className="breadcrumb-link">
                Dashboard
              </Link>
              <span className="breadcrumb-sep">&rsaquo;</span>
              <span className="breadcrumb-current">Penerimaan Barang</span>
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="btn-secondary-outline"
                onClick={() => tableRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                Daftar Penerimaan
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="7" y1="9" x2="11" y2="9" />
                  <line x1="7" y1="13" x2="13" y2="13" />
                  <line x1="7" y1="17" x2="10" y2="17" />
                  <polyline points="14 11 16 13 19 9" />
                </svg>
                <span>Catat Penerimaan Baru</span>
              </button>
            </div>
          </div>

          {/* DATA TABLE CARD */}
          <div className="table-card mb-24" ref={tableRef}>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID Penerimaan</th>
                    <th>Nomor Pembelian</th>
                    <th>Nama Supplier</th>
                    <th>ID Pengguna</th>
                    <th>Tanggal Penerimaan</th>
                    <th>Nama Barang</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {penerimaanList.map((item) => (
                    <tr key={item.id}>
                      <td className="font-semibold text-navy">{item.id}</td>
                      <td>
                        <span className="po-link">{item.nomorPO}</span>
                      </td>
                      <td className="text-dark">{item.supplier}</td>
                      <td className="text-muted">{item.idPengguna}</td>
                      <td className="text-muted">{formatTanggalIndo(item.tanggal)}</td>
                      <td className="text-dark">{item.namaBarang}</td>
                      <td className="text-muted keterangan-cell">{item.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="form-card" ref={formRef}>
            <div className="form-card-header">
              <h2>Form Pencatatan Penerimaan Barang</h2>
              <p>
                Informasi penerimaan barang terhubung dengan Pembelian, Supplier, Petugas, dan Detail Pembelian.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid-3">
                {/* Baris 1 */}
                <div className="form-group">
                  <label>ID Penerimaan (Otomatis)</label>
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    readOnly
                    className="form-control readonly-input"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Nomor Pembelian <span className="required">*</span>
                  </label>
                  <select
                    name="nomorPO"
                    value={formData.nomorPO}
                    onChange={handlePOChange}
                    className="form-control select-control"
                    required
                  >
                    {masterPembelian.map((po) => (
                      <option key={po.nomorPO} value={po.nomorPO}>
                        {po.nomorPO}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Nama Supplier</label>
                  <input
                    type="text"
                    name="supplier"
                    value={formData.supplier}
                    readOnly
                    className="form-control readonly-input"
                  />
                </div>

                {/* Baris 2 */}
                <div className="form-group">
                  <label>ID Pengguna</label>
                  <input
                    type="text"
                    name="idPengguna"
                    value={formData.idPengguna}
                    readOnly
                    className="form-control readonly-input"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Tanggal Penerimaan <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    name="tanggal"
                    value={formData.tanggal}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nama Barang</label>
                  <input
                    type="text"
                    name="namaBarang"
                    value={formData.namaBarang}
                    readOnly
                    className="form-control readonly-input"
                  />
                </div>

                {/* Baris 3 (Full Width Textarea) */}
                <div className="form-group col-span-3">
                  <label>Keterangan</label>
                  <textarea
                    name="keterangan"
                    rows="3"
                    value={formData.keterangan}
                    onChange={handleChange}
                    className="form-control textarea-control"
                    placeholder="Masukkan keterangan penerimaan barang..."
                  />
                </div>
              </div>

              <div className="form-card-footer">
                <button type="submit" className="btn-primary">
                  Simpan Penerimaan
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default PenerimaanBarang;