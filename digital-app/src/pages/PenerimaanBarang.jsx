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
            ["layers", "Data Bahan", "/bahan", false],
            ["local_shipping", "Penerimaan Barang", "/penerimaan-barang", true],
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