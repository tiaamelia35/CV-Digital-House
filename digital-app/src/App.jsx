import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import DashboardMarketing from "./pages/DashboardMarketing";
import DataPelanggan from "./pages/DataPelanggan";
import TambahPelanggan from "./pages/TambahPelanggan";
import ManajemenPesanan from "./pages/ManajemenPesanan";
import DashboardOwner from "./pages/DashboardOwner";
import ManageUsers from "./pages/ManageUsers";
import AddUser from "./pages/AddUser";

import DashboardDesainProduksi from "./pages/DashboardDesainProduksi";
import PersetujuanDesain from "./pages/PersetujuanDesain";
import DataBahan from "./pages/DataBahan";
import TambahBahan from "./pages/TambahBahan";
import PenerimaanBarang from "./pages/PenerimaanBarang";

import SpesifikasiPesanan from "./pages/SpesifikasiPesanan";
import ReferensiDesain from "./pages/ReferensiDesain";
import PemeriksaanPelanggan from "./pages/PemeriksaanPelanggan";
import HasilPersetujuan from "./pages/HasilPersetujuan";
import DisetujuiRevisi from "./pages/DisetujuiRevisi";
import DataBarang from "./pages/DataBarang";
import TambahBarang from "./pages/TambahBarang";
import Keuangan from "./pages/Keuangan";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Marketing */}
        <Route path="/dashboard-marketing" element={<DashboardMarketing />} />
        <Route path="/pelanggan" element={<DataPelanggan />} />
        <Route path="/tambah-pelanggan" element={<TambahPelanggan />} />
        <Route path="/pesanan" element={<ManajemenPesanan />} />
        <Route path="/dashboard-owner" element={<DashboardOwner />} />
        <Route path="/pengguna" element={<ManageUsers />} />
        <Route path="/pengguna/tambah" element={<AddUser />} />
        <Route path="/barang" element={<DataBarang />} />
        <Route path="/barang/tambah" element={<TambahBarang />} />

        {/* Desain & Produksi */}
        <Route
          path="/dashboard-desain-produksi"
          element={<DashboardDesainProduksi />}
        />
        <Route
          path="/persetujuan-desain"
          element={<PersetujuanDesain />}
        />
        <Route
          path="/bahan"
          element={<DataBahan />}
        />
        <Route
          path="/bahan/tambah"
          element={<TambahBahan />}
        />
        <Route
          path="/penerimaan-barang"
          element={<PenerimaanBarang />}
        />

        {/* Lima Tahapan Persetujuan Desain */}
        <Route
          path="/spesifikasi-pesanan"
          element={<SpesifikasiPesanan />}
        />
        <Route
          path="/referensi-desain"
          element={<ReferensiDesain />}
        />
        <Route
          path="/pemeriksaan-pelanggan"
          element={<PemeriksaanPelanggan />}
        />
        <Route
          path="/hasil-persetujuan"
          element={<HasilPersetujuan />}
        />
        <Route
          path="/disetujui-revisi"
          element={<DisetujuiRevisi />}
        />
        <Route path="/dashboard-keuangan" element={<Keuangan />} />
        <Route path="/keuangan/supplier" element={<Keuangan />} />
        <Route path="/keuangan/pembelian" element={<Keuangan />} />
        <Route path="/keuangan/pembelian/buat" element={<Keuangan />} />
        <Route path="/keuangan/penerimaan-barang" element={<Keuangan />} />
        <Route path="/keuangan/pembayaran" element={<Keuangan />} />
        <Route path="/keuangan/pembayaran/catat" element={<Keuangan />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;