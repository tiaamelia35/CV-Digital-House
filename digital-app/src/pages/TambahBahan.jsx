import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "./DataBahan.css";

function TambahBahan() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");

  const getSavedBahan = () => {
    const saved = localStorage.getItem("dataBahanList");
    if (saved) return JSON.parse(saved);
    return [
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
  };

  const [existingList, setExistingList] = useState(getSavedBahan);
  const bahanEdit = editId
    ? existingList.find((item) => item.id === editId)
    : null;

  const nextId =
    bahanEdit?.id ||
    `BHN-${String(existingList.length + 1).padStart(3, "0")}`;

  const [formData, setFormData] = useState({
    id: bahanEdit?.id || nextId,
    nama: bahanEdit?.nama || "",
    jenis: bahanEdit?.jenis || "Kertas Cetak",
    warna: bahanEdit?.warna === "-" ? "" : bahanEdit?.warna || "",
    satuan: bahanEdit?.satuan || "Rim",
    harga: bahanEdit ? String(bahanEdit.harga) : "350000",
    stok: bahanEdit ? String(bahanEdit.stok) : "25",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nama.trim()) {
      alert("Nama Bahan wajib diisi!");
      return;
    }

    const bahanDisimpan = {
      id: formData.id,
      nama: formData.nama.trim(),
      jenis: formData.jenis,
      warna: formData.warna.trim() || "-",
      satuan: formData.satuan,
      stok: Number(formData.stok) || 0,
      harga: Number(formData.harga) || 0,
    };

    const updatedList = editId
      ? existingList.map((item) =>
          item.id === editId ? bahanDisimpan : item
        )
      : [...existingList, bahanDisimpan];
    setExistingList(updatedList);
    localStorage.setItem("dataBahanList", JSON.stringify(updatedList));

    navigate("/bahan");
  };

  const isStokMenipis = (Number(formData.stok) || 0) <= 15;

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
          <div className="header-title-group">
            <button
              type="button"
              className="back-icon-btn"
              onClick={() => navigate("/bahan")}
              title="Kembali"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
            <h1 className="page-title">
              {editId ? "Ubah Data Bahan" : "Tambah Bahan Baru"}
            </h1>
          </div>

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
          {/* Breadcrumb & Kembali Button */}
          <div className="sub-header">
            <div className="breadcrumb">
              <Link to="/dashboard-desain-produksi" className="breadcrumb-link">
                Dashboard
              </Link>
              <span className="breadcrumb-sep">&rsaquo;</span>
              <Link to="/bahan" className="breadcrumb-link">
                Data Bahan
              </Link>
              <span className="breadcrumb-sep">&rsaquo;</span>
              <span className="breadcrumb-current">Tambah Bahan</span>
            </div>

            <button
              type="button"
              className="btn-secondary-outline"
              onClick={() => navigate("/bahan")}
            >
              <span>&larr;</span> Kembali ke Data Bahan
            </button>
          </div>

          {/* FORM CARD */}
          <form onSubmit={handleSubmit}>
            <div className="form-card">
              <div className="form-card-header">
                <h2>Informasi Bahan</h2>
                <p>Lengkapi atribut bahan baku sesuai data master ERD.</p>
              </div>

              <div className="form-grid">
                {/* Baris 1 */}
                <div className="form-group">
                  <label>ID Bahan (Otomatis)</label>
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
                    Nama Bahan <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="nama"
                    placeholder="Contoh: Kertas Karton Duplex 310gsm"
                    value={formData.nama}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Baris 2 */}
                <div className="form-group">
                  <label>
                    Jenis Bahan <span className="required">*</span>
                  </label>
                  <select
                    name="jenis"
                    value={formData.jenis}
                    onChange={handleChange}
                    className="form-control select-control"
                    required
                  >
                    <option value="Kertas Cetak">Kertas Cetak</option>
                    <option value="Tinta">Tinta</option>
                    <option value="Vinyl / Banner">Vinyl / Banner</option>
                    <option value="Laminasi">Laminasi</option>
                    <option value="Bahan Pendukung">Bahan Pendukung</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Warna</label>
                  <input
                    type="text"
                    name="warna"
                    placeholder="Contoh: Putih / Natural / Cyan"
                    value={formData.warna}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* Baris 3 */}
                <div className="form-group">
                  <label>
                    Satuan <span className="required">*</span>
                  </label>
                  <select
                    name="satuan"
                    value={formData.satuan}
                    onChange={handleChange}
                    className="form-control select-control"
                    required
                  >
                    <option value="Rim">Rim</option>
                    <option value="Botol 1L">Botol 1L</option>
                    <option value="Roll">Roll</option>
                    <option value="Lembar">Lembar</option>
                    <option value="Pack">Pack</option>
                    <option value="Pcs">Pcs</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Harga Bahan (Rp) <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    name="harga"
                    min="0"
                    value={formData.harga}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Baris 4 */}
                <div className="form-group">
                  <label>
                    Persediaan Awal <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    name="stok"
                    min="0"
                    value={formData.stok}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Indikator Persediaan (Otomatis)</label>
                  <div className="indicator-box">
                    <span
                      className={`badge ${
                        isStokMenipis ? "badge-danger" : "badge-success"
                      }`}
                    >
                      {isStokMenipis ? "Persediaan Menipis" : "Persediaan Aman"}
                    </span>
                    <span className="indicator-note">
                      Otomatis, tidak perlu diinput
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER BUTTONS */}
            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate("/bahan")}
              >
                Batal
              </button>
              <button type="submit" className="btn-primary">
                {editId ? "Simpan Perubahan" : "Simpan Bahan"}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default TambahBahan;