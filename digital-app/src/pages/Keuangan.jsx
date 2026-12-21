import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  PieChart,
  Coins,
  PlusCircle,
  Download,
  Search,
  X
} from 'lucide-react';

export default function Keuangan() {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('Semua');

  const [transactions, setTransactions] = useState([
    {
      _id: 'TRX-202612-001',
      tanggal: '2026-12-15',
      jenis: 'Pemasukan',
      kategori: 'Penjualan POS',
      keterangan: 'Pelunasan Pesanan Makrab #PSN001',
      nominal: 1750000,
      status: 'Lunas'
    },
    {
      _id: 'EXP-202612-014',
      tanggal: '2026-12-14',
      jenis: 'Pengeluaran',
      kategori: 'Pembelian Bahan',
      keterangan: 'Pembelian Kain Cotton Combed 30s',
      nominal: 850000,
      status: 'Lunas'
    },
    {
      _id: 'TRX-202612-002',
      tanggal: '2026-12-10',
      jenis: 'Pemasukan',
      kategori: 'DP Pesanan',
      keterangan: 'DP 50% Seragam PDL #PSN002',
      nominal: 1800000,
      status: 'Lunas'
    }
  ]);

  const [formData, setFormData] = useState({
    jenis: 'Pemasukan',
    kategori: '',
    nominal: '',
    keterangan: ''
  });

  const totalPemasukan = transactions
    .filter((t) => t.jenis === 'Pemasukan')
    .reduce((acc, t) => acc + t.nominal, 0);

  const totalPengeluaran = transactions
    .filter((t) => t.jenis === 'Pengeluaran')
    .reduce((acc, t) => acc + t.nominal, 0);

  const labaBersih = totalPemasukan - totalPengeluaran;

  const filteredTransactions = transactions.filter((t) => {
    const matchSearch =
      t.keterangan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.kategori.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t._id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = filterType === 'Semua' || t.jenis === filterType;
    return matchSearch && matchType;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.kategori || !formData.nominal) return;

    const newTx = {
      _id: `${formData.jenis === 'Pemasukan' ? 'TRX' : 'EXP'}-${Date.now().toString().slice(-6)}`,
      tanggal: new Date().toISOString().split('T')[0],
      jenis: formData.jenis,
      kategori: formData.kategori,
      keterangan: formData.keterangan || '-',
      nominal: parseFloat(formData.nominal),
      status: 'Lunas'
    };

    setTransactions([newTx, ...transactions]);
    setShowModal(false);
    setFormData({ jenis: 'Pemasukan', kategori: '', nominal: '', keterangan: '' });
  };

  return (
    <div className="p-6 space-y-6">
      {/* HEADER DAN AKSI UTAMA */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard Keuangan</h1>
          <p className="text-sm text-slate-500">
            Pencatatan kas masuk, biaya operasional, dan laba rugi CV Digital House
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download className="w-4 h-4" />
            Export Laporan
          </button>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700"
          >
            <PlusCircle className="w-4 h-4" />
            Input Transaksi
          </button>
        </div>
      </div>

      {/* RINGKASAN METRIK (KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Total Pemasukan</span>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-800">
            Rp {totalPemasukan.toLocaleString('id-ID')}
          </div>
          <p className="text-xs text-slate-400 mt-1">Akumulasi kas masuk</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Total Pengeluaran</span>
            <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-800">
            Rp {totalPengeluaran.toLocaleString('id-ID')}
          </div>
          <p className="text-xs text-slate-400 mt-1">Beban operasional &amp; bahan</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Laba Bersih</span>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-800">
            Rp {labaBersih.toLocaleString('id-ID')}
          </div>
          <p className="text-xs text-slate-400 mt-1">Selisih arus kas</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-sm font-medium">Status Kas</span>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <PieChart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-600">Balanced</div>
          <p className="text-xs text-slate-400 mt-1">Terverifikasi sistem</p>
        </div>
      </div>

      {/* TABEL JURNAL TRANSAKSI */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Jurnal Mutasi Keuangan</h3>
            <p className="text-sm text-slate-500">
              Daftar transaksi penerimaan DP, pelunasan, dan biaya operasional
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari transaksi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-1.5 text-sm text-slate-600 focus:outline-none"
            >
              <option value="Semua">Semua Jenis</option>
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-4">ID / Tanggal</th>
                <th className="py-3 px-4">Jenis</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Keterangan</th>
                <th className="py-3 px-4 text-right">Nominal (Rp)</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <tr key={tx._id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{tx._id}</p>
                      <p className="text-xs text-slate-400">{tx.tanggal}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          tx.jenis === 'Pemasukan'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {tx.jenis}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{tx.kategori}</td>
                    <td className="py-3 px-4 text-slate-600">{tx.keterangan}</td>
                    <td
                      className={`py-3 px-4 text-right font-semibold ${
                        tx.jenis === 'Pemasukan' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {tx.jenis === 'Pemasukan' ? '+' : '-'} Rp {tx.nominal.toLocaleString('id-ID')}
                    </td>
                                        <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">
                    Tidak ada transaksi yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL INPUT TRANSAKSI BARU */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Input Transaksi Keuangan</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Jenis Transaksi
                </label>
                <select
                  value={formData.jenis}
                  onChange={(e) => setFormData({ ...formData, jenis: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                >
                  <option value="Pemasukan">Pemasukan</option>
                  <option value="Pengeluaran">Pengeluaran</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Kategori
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Penjualan POS / Pembelian Bahan"
                  value={formData.kategori}
                  onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nominal (Rp)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="Contoh: 500000"
                  value={formData.nominal}
                  onChange={(e) => setFormData({ ...formData, nominal: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Keterangan
                </label>
                <textarea
                  rows="3"
                  placeholder="Keterangan transaksi..."
                  value={formData.keterangan}
                  onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

