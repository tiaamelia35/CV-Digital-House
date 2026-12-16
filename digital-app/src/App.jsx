
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import DashboardMarketing from "./pages/DashboardMarketing";
import DataPelanggan from "./pages/DataPelanggan";
import TambahPelanggan from "./pages/TambahPelanggan";
import ManajemenPesanan from "./pages/ManajemenPesanan";

import DashboardDesainProduksi from "./pages/DashboardDesainProduksi";
import PersetujuanDesain from "./pages/PersetujuanDesain";

import SpesifikasiPesanan from "./pages/SpesifikasiPesanan";
import ReferensiDesain from "./pages/ReferensiDesain";
import PemeriksaanPelanggan from "./pages/PemeriksaanPelanggan";
import HasilPersetujuan from "./pages/HasilPersetujuan";
import DisetujuiRevisi from "./pages/DisetujuiRevisi";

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

        {/* Desain & Produksi */}
        <Route
          path="/dashboard-desain-produksi"
          element={<DashboardDesainProduksi />}
        />

        <Route
          path="/persetujuan-desain"
          element={<PersetujuanDesain />}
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
