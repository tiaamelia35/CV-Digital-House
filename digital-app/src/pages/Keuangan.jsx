import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
import { useSharedFinance } from '../hooks/useSharedFinance';
import { defaultPurchases, defaultReceipts, defaultSuppliers } from '../services/financeStorage';

const readFinanceStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

export default function Keuangan() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('Semua');
  const [supplierSearch, setSupplierSearch] = useState('');
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [editingSupplierId, setEditingSupplierId] = useState(null);
  const [supplierForm, setSupplierForm] = useState({
    nama: '',
    telepon: '',
    alamat: ''
  });
  const [suppliers, setSuppliers] = useSharedFinance('suppliers', defaultSuppliers);
  const [purchases, setPurchases] = useSharedFinance('purchases', defaultPurchases);
  const [receipts, setReceipts] = useSharedFinance('receipts', defaultReceipts);
  const [selectedPurchaseId, setSelectedPurchaseId] = useState('PO-2026-0054');
  const [purchaseSearch, setPurchaseSearch] = useState('');
  const [createPurchaseSupplier, setCreatePurchaseSupplier] = useState('');
  const [createPurchaseDate, setCreatePurchaseDate] = useState('2026-12-14');
  const [createPurchaseItems, setCreatePurchaseItems] = useState([
    { name: '', quantity: '', price: '' }
  ]);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  const [editPaymentForm, setEditPaymentForm] = useState(null);
  const [payments, setPayments] = useState(() =>
    readFinanceStorage('digitalHousePayments', [
      { id: 'BYR-2026-0210', orderId: 'ORD-2026-0140', invoiceId: 'PLG-001 - PT Sinar Abadi', date: '14 Des 2026', amount: 12500000, totalBill: 6250000, paid: 12500000, method: 'Transfer BCA', status: 'DP' },
      { id: 'BYR-2026-0209', orderId: 'ORD-2026-0139', invoiceId: 'PLG-002 - Dinas Pendidikan Kota', date: '13 Des 2026', amount: 18250000, totalBill: 18250000, paid: 18250000, method: 'Transfer Mandiri', status: 'Lunas' }
    ])
  );
  const [financeOrders, setFinanceOrders] = useState(() =>
    readFinanceStorage('dataPesanan', [
      { nomor: 'ORD-2026-0142', pelanggan: 'PLG-001' },
      { nomor: 'ORD-2026-0139', pelanggan: 'PLG-002' }
    ])
  );
  const [financeCustomers, setFinanceCustomers] = useState(() =>
    readFinanceStorage('dataPelanggan', [
      { id: 'PLG-001', instansi: 'PT Sinar Abadi' },
      { id: 'PLG-002', instansi: 'Dinas Pendidikan Kota' }
    ])
  );
  const [paymentForm, setPaymentForm] = useState({
    orderId: '',
    invoiceId: '',
    totalBill: '',
    paidPreviously: '',
    amount: '',
    date: '2026-12-14',
    method: 'Transfer Bank (BCA)',
    status: 'DP',
    note: ''
  });

  const resetPaymentForm = () => {
    setPaymentForm({
      orderId: '',
      invoiceId: '',
      totalBill: '',
      paidPreviously: '',
      amount: '',
      date: '2026-12-14',
      method: 'Transfer Bank (BCA)',
      status: 'DP',
      note: ''
    });
  };

  useEffect(() => {
    localStorage.setItem('digitalHousePayments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    const syncFinanceData = () => {
      setFinanceOrders(readFinanceStorage('dataPesanan', financeOrders));
      setFinanceCustomers(readFinanceStorage('dataPelanggan', financeCustomers));
    };
    window.addEventListener('storage', syncFinanceData);
    window.addEventListener('focus', syncFinanceData);
    return () => {
      window.removeEventListener('storage', syncFinanceData);
      window.removeEventListener('focus', syncFinanceData);
    };
  }, [financeOrders, financeCustomers]);

  const openPaymentForEdit = (payment) => {
    const monthMap = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      Mei: '05',
      Jun: '06',
      Jul: '07',
      Agu: '08',
      Sep: '09',
      Okt: '10',
      Nov: '11',
      Des: '12'
    };
    const parts = payment.date?.split(' ');
    const dateInput =
      parts?.length === 3
        ? `${parts[2]}-${monthMap[parts[1]] || '01'}-${parts[0].padStart(2, '0')}`
        : '2026-12-14';

    setEditingPaymentId(payment.id);
    setPaymentForm({
      orderId: payment.orderId,
      invoiceId: payment.invoiceId,
      totalBill: String(payment.totalBill),
      paidPreviously: String(payment.amount),
      amount: '',
      date: dateInput,
      method: payment.method,
      status: payment.status,
      note: ''
    });
    navigate('/keuangan/pembayaran/catat', { state: { paymentId: payment.id } });
  };

  const financeMenus = [
    { label: 'Dashboard', icon: 'dashboard', path: '/dashboard-keuangan' },
    { label: 'Data Supplier', icon: 'store', path: '/keuangan/supplier' },
    { label: 'Mengelola Pembelian', icon: 'shopping_cart', path: '/keuangan/pembelian' },
    { label: 'Penerimaan Barang', icon: 'local_shipping', path: '/keuangan/penerimaan-barang' },
    { label: 'Mengelola Pembayaran', icon: 'payments', path: '/keuangan/pembayaran' }
  ];
  const activeMenu =
    financeMenus.find((menu) => menu.path === location.pathname) ||
    (location.pathname.startsWith('/keuangan/pembelian')
      ? financeMenus[2]
      : location.pathname.startsWith('/keuangan/pembayaran')
        ? financeMenus[4]
        : financeMenus[0]);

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

  const openSupplierModal = (supplier = null) => {
    if (supplier) {
      setEditingSupplierId(supplier.id);
      setSupplierForm({
        nama: supplier.nama,
        telepon: supplier.telepon,
        alamat: supplier.alamat
      });
    } else {
      setEditingSupplierId(null);
      setSupplierForm({ nama: '', telepon: '', alamat: '' });
    }
    setShowSupplierModal(true);
  };

  const handleSupplierSubmit = (e) => {
    e.preventDefault();
    if (!supplierForm.nama.trim() || !supplierForm.telepon.trim() || !supplierForm.alamat.trim()) return;

    if (editingSupplierId) {
      setSuppliers((current) =>
        current.map((supplier) =>
          supplier.id === editingSupplierId ? { ...supplier, ...supplierForm } : supplier
        )
      );
    } else {
      const nextNumber =
        suppliers.reduce((max, supplier) => {
          const number = Number(supplier.id.replace(/\D/g, ''));
          return Number.isFinite(number) ? Math.max(max, number) : max;
        }, 0) + 1;
      setSuppliers((current) => [
        ...current,
        {
          id: `SUP-${String(nextNumber).padStart(3, '0')}`,
          ...supplierForm
        }
      ]);
    }
    setShowSupplierModal(false);
  };

  const deleteSupplier = (supplierId) => {
    if (window.confirm('Hapus supplier ini?')) {
      setSuppliers((current) => current.filter((supplier) => supplier.id !== supplierId));
    }
  };

  const filteredSuppliers = suppliers.filter((supplier) =>
    [supplier.id, supplier.nama, supplier.telepon, supplier.alamat].some((value) =>
      value.toLowerCase().includes(supplierSearch.toLowerCase())
    )
  );

  const filteredPurchases = purchases.filter((purchase) =>
    [purchase.id, purchase.supplierId, purchase.supplierName, purchase.officer, purchase.status].some((value) =>
      value.toLowerCase().includes(purchaseSearch.toLowerCase())
    )
  );
  const selectedPurchase = purchases.find((purchase) => purchase.id === selectedPurchaseId) || purchases[0];
  const createPurchaseTotal = createPurchaseItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0) * (Number(item.price) || 0),
    0
  );
  const pendingPurchases = purchases.filter((purchase) => purchase.status !== 'Diterima Lengkap');
  const receiptPurchase = pendingPurchases[0];
  const pendingPurchaseBelow = pendingPurchases.slice(1);
  const [receiptDate, setReceiptDate] = useState('2026-12-14');
  const [receiptNote, setReceiptNote] = useState('Barang diterima lengkap, kondisi baik dan sesuai pesanan pembelian.');

  const updateCreatePurchaseItem = (index, field, value) => {
    setCreatePurchaseItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item))
    );
  };

  const savePurchase = () => {
    const supplierName = createPurchaseSupplier.trim();
    if (!supplierName || createPurchaseItems.some((item) => !item.name || !item.quantity || !item.price)) return;

    let supplier = suppliers.find(
      (item) =>
        item.nama.toLowerCase() === supplierName.toLowerCase() ||
        item.id.toLowerCase() === supplierName.toLowerCase()
    );

    if (!supplier) {
      const nextSupplierNumber =
        suppliers.reduce((max, item) => {
          const number = Number(item.id.replace(/\D/g, ''));
          return Number.isFinite(number) ? Math.max(max, number) : max;
        }, 0) + 1;
      supplier = {
        id: `SUP-${String(nextSupplierNumber).padStart(3, '0')}`,
        nama: supplierName,
        telepon: '-',
        alamat: '-'
      };
      setSuppliers((current) => [...current, supplier]);
    }

    const nextNumber =
      purchases.reduce((max, purchase) => {
        const number = Number(purchase.id.replace(/\D/g, '').slice(-4));
        return Number.isFinite(number) ? Math.max(max, number) : max;
      }, 54) + 1;
    const id = `PO-2026-${String(nextNumber).padStart(4, '0')}`;
    const purchase = {
      id,
      supplierId: supplier.id,
      supplierName: supplier.nama,
      officer: 'USR-004 — Budi Hartono',
      date: new Date(`${createPurchaseDate}T00:00:00`).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      status: 'Menunggu Pengiriman',
      items: createPurchaseItems.map((item) => ({
        name: item.name,
        quantity: `${item.quantity} Unit`,
        price: (Number(item.quantity) || 0) * (Number(item.price) || 0)
      }))
    };
    setPurchases((current) => [purchase, ...current]);
    setSelectedPurchaseId(id);
    navigate('/keuangan/pembelian');
  };

  const formatRupiahInput = (value) => {
    const digits = String(value || '').replace(/\D/g, '');
    return digits ? `Rp ${Number(digits).toLocaleString('id-ID')}` : '';
  };

  const updateRupiahInput = (field, value) => {
    setPaymentForm((current) => ({
      ...current,
      [field]: String(value).replace(/\D/g, '')
    }));
  };

  const customerLabel = (customerId) => {
    const customer = financeCustomers.find((item) => item.id === customerId);
    return `${customerId}${customer ? ` - ${customer.instansi || customer.nama || ''}` : ''}`;
  };

  const editingPayment = payments.find((payment) => payment.id === editingPaymentId);
  const availablePaymentOrders = financeOrders.filter(
    (order) =>
      order.nomor === editingPayment?.orderId ||
      !payments.some((payment) => payment.orderId === order.nomor)
  );

  const handlePaymentOrderChange = (orderNumber) => {
    const order = financeOrders.find((item) => item.nomor === orderNumber);
    setPaymentForm((current) => ({
      ...current,
      orderId: orderNumber,
      invoiceId: customerLabel(order?.pelanggan)
    }));
  };

  useEffect(() => {
    if (
      location.pathname === '/keuangan/pembayaran/catat' &&
      !editingPaymentId &&
      availablePaymentOrders.length > 0 &&
      !availablePaymentOrders.some((order) => order.nomor === paymentForm.orderId)
    ) {
      const firstOrder = availablePaymentOrders[0];
      setPaymentForm((current) => ({
        ...current,
        orderId: firstOrder.nomor,
        invoiceId: customerLabel(firstOrder.pelanggan)
      }));
    }
  }, [location.pathname, editingPaymentId, payments, financeOrders]);

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">
      <aside className="hidden lg:flex w-64 h-screen sticky top-0 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Keuangan</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {financeMenus.map((menu) => (
            <Link
              key={menu.path}
              to={menu.path}
              className={`flex items-center gap-3 px-3 py-3 rounded text-sm font-medium ${
                activeMenu.path === menu.path
                  ? 'bg-[#2864A6] text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              <span className="material-symbols-outlined">{menu.icon}</span>
              {menu.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 text-blue-100 hover:bg-white/10 rounded text-sm"
          >
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 mr-2"
            aria-label="Buka menu"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-semibold text-lg text-[#183153]">
            {location.pathname === '/keuangan/pembayaran/catat'
              ? (editingPaymentId ? 'Edit Pembayaran' : 'Catat Pembayaran')
              : location.pathname === '/keuangan/pembelian/buat'
              ? 'Buat Pembelian'
              : activeMenu.path === '/dashboard-keuangan'
                ? 'Dashboard Keuangan'
                : activeMenu.path === '/keuangan/supplier'
                  ? 'Mengelola Data Supplier'
                  : activeMenu.label}
          </h1>
          {activeMenu.path === '/dashboard-keuangan' && (
            <div className="hidden xl:flex items-center">
              <div className="relative mr-5">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  placeholder="Cari supplier, pembelian, pembayaran..."
                  className="w-72 rounded-md border border-slate-200 py-2 pl-9 pr-3 text-sm focus:outline-none"
                />
              </div>
              <button type="button" className="relative mr-5 text-slate-500" aria-label="Notifikasi">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute -right-0.5 top-0 h-2 w-2 rounded-full bg-teal-500" />
              </button>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183153] text-xs font-semibold text-white">
                  BH
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-slate-800">Budi Hartono</p>
                  <p className="text-[10px] text-slate-500">Keuangan</p>
                </div>
              </div>
            </div>
          )}
        </header>

        {menuOpen && (
          <nav className="lg:hidden bg-[#183153] text-white p-4 space-y-3">
            {financeMenus.map((menu) => (
              <Link
                key={menu.path}
                to={menu.path}
                className="flex items-center gap-3"
                onClick={() => setMenuOpen(false)}
              >
                <span className="material-symbols-outlined">{menu.icon}</span>
                {menu.label}
              </Link>
            ))}
            <Link to="/" className="block">
              Keluar
            </Link>
          </nav>
        )}

        <main className="p-6 space-y-6">
          {location.pathname === '/dashboard-keuangan' ? (
            <>
      <div className="text-sm text-slate-500">
        Beranda
        <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
        <span className="text-[#183153] font-medium">Dashboard Keuangan</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          ['Total Pembayaran', 'Rp 184,5 Jt', 'Nilai tagihan belum lunas'],
          ['Pembayaran Diterima', 'Rp 142,0 Jt', 'DP & Pelunasan masuk'],
          ['Sisa Tagihan', 'Rp 42,5 Jt', 'Menunggu pelunasan'],
          ['Total Pembelian', 'Rp 68,2 Jt', '18 transaksi pengadaan'],
          ['Supplier Aktif', '15', 'Pemasok kertas & bahan']
        ].map(([title, value, description]) => (
          <div key={title} className="rounded-lg border border-slate-200 bg-white px-5 py-4">
            <p className="text-xs font-medium text-slate-500">{title}</p>
            <p className={`mt-2 text-xl font-bold ${title === 'Pembayaran Diterima' ? 'text-emerald-600' : title === 'Total Pembelian' ? 'text-blue-600' : title === 'Supplier Aktif' ? 'text-teal-600' : 'text-slate-800'}`}>{value}</p>
            <p className="mt-1 text-[11px] text-slate-400">{description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex items-start justify-between px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-800">Pembayaran Perlu Diperkasa</h2>
              <p className="text-xs text-slate-500">Pesanan dengan status DP atau Belum Lunas</p>
            </div>
            <button type="button" className="text-xs text-blue-600">Kelola</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3">No. Pesanan</th>
                  <th className="px-5 py-3">Pelanggan</th>
                  <th className="px-5 py-3">Sisa Tagihan</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-4">ORD-2026-0142</td>
                  <td className="px-5 py-4">PT Sinar Abadi</td>
                  <td className="px-5 py-4">Rp 6.250.000</td>
                  <td className="px-5 py-4"><span className="rounded bg-amber-100 px-2 py-1 text-amber-700">DP</span></td>
                </tr>
                <tr>
                  <td className="px-5 py-4">ORD-2026-0139</td>
                  <td className="px-5 py-4">Kopi Kenangan Senja</td>
                  <td className="px-5 py-4">Rp 4.600.000</td>
                  <td className="px-5 py-4"><span className="rounded bg-rose-100 px-2 py-1 text-rose-700">Belum Lunas</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex items-start justify-between px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-800">Pembelian Terbaru</h2>
              <p className="text-xs text-slate-500">Transaksi pengadaan ke supplier</p>
            </div>
            <button type="button" className="text-xs text-blue-600">Kelola</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3">ID Pembelian</th>
                  <th className="px-5 py-3">Supplier</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-4">PO-2026-0054</td>
                  <td className="px-5 py-4">PT Kertas Jaya Makmur</td>
                  <td className="px-5 py-4">Rp 14.200.000</td>
                  <td className="px-5 py-4">Menunggu Kirim</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">PO-2026-0053</td>
                  <td className="px-5 py-4">CV Tinta Warna Sejati</td>
                  <td className="px-5 py-4">Rp 6.800.000</td>
                  <td className="px-5 py-4"><span className="rounded bg-emerald-100 px-2 py-1 text-emerald-700">Diterima</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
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
            </>
          ) : location.pathname === '/keuangan/pembelian/buat' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  <span>Dashboard</span>
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span>Mengelola Pembelian</span>
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">Buat Pembelian</span>
                </div>
                <Link
                  to="/keuangan/pembelian"
                  className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
                >
                  ← Kembali ke Daftar Pembelian
                </Link>
              </div>

              <section className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-800">Informasi Pembelian</h2>
                <p className="mb-4 text-xs text-slate-500">Lengkapi data supplier, petugas pembelian, dan tanggal transaksi.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">ID Pembelian</label>
                    <input value="PO-2026-0055" readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">Supplier *</label>
                    <input
                      list="supplier-options"
                      value={createPurchaseSupplier}
                      onChange={(e) => setCreatePurchaseSupplier(e.target.value)}
                      placeholder="Ketik nama supplier"
                      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
                    />
                    <datalist id="supplier-options">
                      {suppliers.map((supplier) => (
                        <option key={supplier.id} value={supplier.nama} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">Petugas Pembelian</label>
                    <input value="USR-004 — Budi Hartono" readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">Tanggal Pembelian *</label>
                    <input type="date" value={createPurchaseDate} onChange={(e) => setCreatePurchaseDate(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                  </div>
                </div>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-slate-800">Detail Barang yang Dibeli</h2>
                    <p className="text-xs text-slate-500">Tambahkan daftar barang atau bahan beserta jumlah dan harganya.</p>
                  </div>
                  <button type="button" onClick={() => setCreatePurchaseItems((current) => [...current, { name: '', quantity: '', price: '' }])} className="text-sm text-blue-600">
                    + Tambah Baris
                  </button>
                </div>
                <div className="space-y-3">
                  {createPurchaseItems.map((item, index) => (
                    <div key={index} className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
                      <input value={item.name} onChange={(e) => updateCreatePurchaseItem(index, 'name', e.target.value)} placeholder="Nama barang/bahan" className="rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm placeholder:text-slate-400 focus:bg-white" />
                      <input value={item.quantity} onChange={(e) => updateCreatePurchaseItem(index, 'quantity', e.target.value)} placeholder="Jumlah" className="rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm placeholder:text-slate-400 focus:bg-white" />
                      <input type="number" value={item.price} onChange={(e) => updateCreatePurchaseItem(index, 'price', e.target.value)} placeholder="Harga (Rp)" className="rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm placeholder:text-slate-400 focus:bg-white" />
                      <button type="button" onClick={() => setCreatePurchaseItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="material-symbols-outlined text-rose-500">delete</button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-5 py-4">
                <div>
                  <p className="text-xs text-slate-500">Total Pembelian (Dihitung otomatis)</p>
                  <p className="text-lg font-bold text-slate-800">Rp{createPurchaseTotal.toLocaleString('id-ID')}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => navigate('/keuangan/pembelian')} className="rounded-md border border-slate-200 px-4 py-2 text-sm">Batal</button>
                  <button type="button" onClick={savePurchase} className="rounded-md bg-[#183153] px-4 py-2 text-sm text-white">Simpan Pembelian</button>
                </div>
              </section>
            </div>
          ) : location.pathname === '/keuangan/pembelian' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Dashboard
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">Mengelola Pembelian</span>
                </div>
                <div className="flex gap-2">
                  <button type="button" className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">Daftar Pembelian</button>
                  <Link to="/keuangan/pembelian/buat" className="rounded-md bg-[#183153] px-3 py-2 text-sm text-white">+ Buat Pembelian</Link>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="p-3">
                  <input value={purchaseSearch} onChange={(e) => setPurchaseSearch(e.target.value)} placeholder="Cari pembelian..." className="w-72 rounded-md border border-slate-200 px-3 py-2 text-sm" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3">ID Pembelian</th>
                        <th className="px-5 py-3">ID Supplier</th>
                        <th className="px-5 py-3">ID Pengguna</th>
                        <th className="px-5 py-3">Tanggal Pembelian</th>
                        <th className="px-5 py-3">Total Pembelian</th>
                        <th className="px-5 py-3">Status Pembelian</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPurchases.map((purchase) => (
                        <tr key={purchase.id} className="text-slate-700">
                          <td className="px-5 py-4 font-medium">{purchase.id}</td>
                          <td className="px-5 py-4">{purchase.supplierId}<br /><span className="text-slate-500">{purchase.supplierName}</span></td>
                          <td className="px-5 py-4">{purchase.officer}</td>
                          <td className="px-5 py-4">{purchase.date}</td>
                          <td className="px-5 py-4">Rp {purchase.items.reduce((total, item) => total + (item.price || 0), 0).toLocaleString('id-ID')}</td>
                          <td className="px-5 py-4">
                            <span className={purchase.status === 'Diterima Lengkap' ? 'rounded bg-emerald-100 px-2 py-1 text-emerald-700' : 'text-blue-700'}>{purchase.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {selectedPurchase && (
                <section className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h2 className="font-bold text-slate-800">Detail Pembelian — {selectedPurchase.id}</h2>
                      <p className="text-xs text-slate-500">Supplier: {selectedPurchase.supplierName}</p>
                    </div>
                    <span className={selectedPurchase.status === 'Diterima Lengkap' ? 'rounded bg-emerald-100 px-2 py-1 text-xs text-emerald-700' : 'text-xs text-blue-700'}>{selectedPurchase.status}</span>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr><th className="px-4 py-3">Nama Barang</th><th className="px-4 py-3">Jumlah</th><th className="px-4 py-3">Harga</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedPurchase.items.map((item, index) => (
                        <tr key={`${item.name}-${index}`}><td className="px-4 py-3">{item.name}</td><td className="px-4 py-3">{item.quantity}</td><td className="px-4 py-3">Rp{item.price.toLocaleString('id-ID')}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="mt-4 border-t border-slate-200 pt-4 text-right">
                    <span className="mr-3 text-sm text-slate-500">Total Pembelian</span>
                    <strong>Rp{selectedPurchase.items.reduce((total, item) => total + item.price, 0).toLocaleString('id-ID')}</strong>
                  </div>
                </section>
              )}
            </div>
          ) : location.pathname === '/keuangan/penerimaan-barang' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Dashboard
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">Penerimaan Barang</span>
                </div>
                <Link to="/keuangan/pembelian" className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                  ← Kembali ke Pembelian
                </Link>
              </div>

              {receiptPurchase && (
                <section className="rounded-lg border border-slate-200 bg-white p-5">
                  <h2 className="font-bold text-slate-800">Catat Penerimaan Barang</h2>
                  <p className="mb-4 text-xs text-slate-500">Lengkapi data penerimaan untuk pembelian yang dipilih.</p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">Nomor Pembelian</label>
                      <input value={receiptPurchase.id} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">Supplier</label>
                      <input value={receiptPurchase.supplierName} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">Tanggal Penerimaan *</label>
                      <input type="date" value={receiptDate} onChange={(e) => setReceiptDate(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">Petugas</label>
                      <input value="USR-004 — Budi Hartono" readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="mb-1 block text-xs text-slate-600">Barang yang Diterima</label>
                    <div className="overflow-x-auto rounded-md border border-slate-200">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                          <tr><th className="px-4 py-3">Nama Barang</th><th className="px-4 py-3">Jumlah</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {receiptPurchase.items.map((item, index) => (
                            <tr key={`${item.name}-${index}`}><td className="px-4 py-3">{item.name}</td><td className="px-4 py-3">{item.quantity}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="mb-1 block text-xs text-slate-600">Keterangan</label>
                    <textarea rows="3" value={receiptNote} onChange={(e) => setReceiptNote(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setPurchases((current) =>
                          current.map((purchase) =>
                            purchase.id === receiptPurchase.id ? { ...purchase, status: 'Diterima Lengkap' } : purchase
                          )
                        );
                        setReceipts((current) => [
                          ...current,
                          {
                            id: `TRM-2026-${String(49 + current.length).padStart(4, '0')}`,
                            nomorPO: receiptPurchase.id,
                            supplier: receiptPurchase.supplierName,
                            idPengguna: 'USR-004',
                            tanggal: receiptDate,
                            namaBarang: receiptPurchase.items.map((item) => item.name).join(', '),
                            keterangan: receiptNote
                          }
                        ]);
                      }}
                      className="rounded-md bg-[#183153] px-4 py-2 text-sm text-white"
                    >
                      Simpan Penerimaan
                    </button>
                  </div>
                </section>
              )}

              {pendingPurchaseBelow.length > 0 && (
                <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 px-5 py-4">
                    <h2 className="font-bold text-slate-800">Pembelian Belum Diterima</h2>
                    <p className="text-xs text-slate-500">Daftar pembelian lama yang masih menunggu penerimaan.</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-xs text-slate-500">
                        <tr>
                          <th className="px-5 py-3">ID Pembelian</th>
                          <th className="px-5 py-3">Supplier</th>
                          <th className="px-5 py-3">Tanggal Pembelian</th>
                          <th className="px-5 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pendingPurchaseBelow.map((purchase) => (
                          <tr key={purchase.id}>
                            <td className="px-5 py-4 font-medium">{purchase.id}</td>
                            <td className="px-5 py-4">{purchase.supplierName}</td>
                            <td className="px-5 py-4">{purchase.date}</td>
                            <td className="px-5 py-4 text-blue-700">{purchase.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          ) : location.pathname === '/keuangan/pembayaran' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Dashboard
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">Mengelola Pembayaran</span>
                </div>
                <Link
                  to="/keuangan/pembayaran/catat"
                  onClick={() => {
                    setEditingPaymentId(null);
                    resetPaymentForm();
                  }}
                  className="rounded-md bg-[#183153] px-3 py-2 text-sm text-white"
                >
                  + Catat Pembayaran
                </Link>
              </div>
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-5 py-3">ID Pembayaran</th>
                        <th className="px-5 py-3">ID Pesanan</th>
                        <th className="px-5 py-3">ID Pelanggan</th>
                        <th className="px-5 py-3">Tanggal Bayar</th>
                        <th className="px-5 py-3">Total Tagihan</th>
                        <th className="px-5 py-3">Jumlah Pembayaran</th>
                        <th className="px-5 py-3">Metode</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {payments.map((payment) => (
                        <tr key={payment.id}>
                          <td className="px-5 py-4">{payment.id}</td>
                          <td className="px-5 py-4">{payment.orderId}</td>
                          <td className="px-5 py-4">{payment.invoiceId}</td>
                          <td className="px-5 py-4">{payment.date}</td>
                          <td className="px-5 py-4">Rp {payment.totalBill.toLocaleString('id-ID')}</td>
                          <td className="px-5 py-4">Rp {payment.amount.toLocaleString('id-ID')}</td>
                          <td className="px-5 py-4">{payment.method}</td>
                          <td className="px-5 py-4">
                            <span className={payment.status === 'Lunas' ? 'rounded bg-emerald-100 px-2 py-1 text-emerald-700' : 'rounded bg-amber-100 px-2 py-1 text-amber-700'}>
                              {payment.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => openPaymentForEdit(payment)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (window.confirm(`Hapus pembayaran ${payment.id}?`)) {
                                    setPayments((current) =>
                                      current.filter((item) => item.id !== payment.id)
                                    );
                                  }
                                }}
                                className="text-slate-400 hover:text-rose-600"
                                title="Hapus pembayaran"
                                aria-label={`Hapus pembayaran ${payment.id}`}
                              >
                                <span className="material-symbols-outlined text-lg">delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {editingPaymentId && editPaymentForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
                  <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-bold text-slate-800">Edit Pembayaran</h2>
                      <button type="button" onClick={() => setEditingPaymentId(null)} className="text-slate-400">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">ID Pembayaran</label>
                        <input value={editPaymentForm.id} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">ID Pesanan</label>
                        <input value={editPaymentForm.orderId} onChange={(e) => setEditPaymentForm({ ...editPaymentForm, orderId: e.target.value })} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">Jumlah Pembayaran</label>
                        <input value={formatRupiahInput(editPaymentForm.amount)} onChange={(e) => setEditPaymentForm({ ...editPaymentForm, amount: e.target.value.replace(/\D/g, '') })} inputMode="numeric" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">Total Tagihan</label>
                        <input value={formatRupiahInput(editPaymentForm.totalBill)} onChange={(e) => setEditPaymentForm({ ...editPaymentForm, totalBill: e.target.value.replace(/\D/g, '') })} inputMode="numeric" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">Metode</label>
                        <input value={editPaymentForm.method} onChange={(e) => setEditPaymentForm({ ...editPaymentForm, method: e.target.value })} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">Status</label>
                        <select value={editPaymentForm.status} onChange={(e) => setEditPaymentForm({ ...editPaymentForm, status: e.target.value })} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm">
                          <option>DP</option>
                          <option>Lunas</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-5 flex justify-end gap-2">
                      <button type="button" onClick={() => setEditingPaymentId(null)} className="rounded-md border border-slate-200 px-4 py-2 text-sm">Batal</button>
                      <button
                        type="button"
                        onClick={() => {
                          setPayments((current) =>
                            current.map((payment) =>
                              payment.id === editingPaymentId
                                ? {
                                    ...payment,
                                    orderId: editPaymentForm.orderId,
                                    amount: Number(editPaymentForm.amount || 0),
                                    totalBill: Number(editPaymentForm.totalBill || 0),
                                    method: editPaymentForm.method,
                                    status: editPaymentForm.status
                                  }
                                : payment
                            )
                          );
                          setEditingPaymentId(null);
                        }}
                        className="rounded-md bg-[#183153] px-4 py-2 text-sm text-white"
                      >
                        Simpan Perubahan
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : location.pathname === '/keuangan/pembayaran/catat' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Dashboard
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span>Mengelola Pembayaran</span>
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">{editingPaymentId ? 'Edit Pembayaran' : 'Catat Pembayaran'}</span>
                </div>
                <Link to="/keuangan/pembayaran" className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                  ← Kembali ke Daftar Pembayaran
                </Link>
              </div>
              <section className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-800">Informasi Pembayaran &amp; Pesanan</h2>
                <p className="mb-4 text-xs text-slate-500">Pilih pesanan untuk menampilkan data pelanggan dan ringkasan tagihan.</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">ID Pembayaran</label>
                    <input value="BYR-2026-0211" readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">ID Pesanan *</label>
                    <select value={paymentForm.orderId} onChange={(e) => handlePaymentOrderChange(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm">
                      {availablePaymentOrders.map((order) => (
                        <option key={order.nomor} value={order.nomor}>
                          {order.nomor}
                        </option>
                      ))}
                      {availablePaymentOrders.length === 0 && (
                        <option value="">Tidak ada pesanan tersedia</option>
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-600">ID Pelanggan</label>
                    <input value={paymentForm.invoiceId} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
                  </div>
                </div>
              </section>
              <section className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-800">Rincian Tagihan &amp; Pembayaran</h2>
                <p className="mb-4 text-xs text-slate-500">Masukkan nominal pembayaran baru, tanggal, metode, dan catatan transaksi.</p>
                {(() => {
                  const remaining = Math.max(0, Number(paymentForm.totalBill || 0) - Number(paymentForm.paidPreviously || 0) - Number(paymentForm.amount || 0));
                  return (
                    <>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div><label className="mb-1 block text-xs text-slate-600">Total Tagihan</label><input value={formatRupiahInput(paymentForm.totalBill)} onChange={(e) => updateRupiahInput('totalBill', e.target.value)} inputMode="numeric" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" /></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Sudah Dibayar Sebelumnya</label><input value={formatRupiahInput(paymentForm.paidPreviously)} onChange={(e) => updateRupiahInput('paidPreviously', e.target.value)} inputMode="numeric" placeholder="Masukkan nominal" className="w-full rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm focus:bg-white" /></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Jumlah Pembayaran Baru *</label><input value={formatRupiahInput(paymentForm.amount)} onChange={(e) => updateRupiahInput('amount', e.target.value)} inputMode="numeric" placeholder="Masukkan nominal" className="w-full rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-sm focus:bg-white" /></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Sisa Tagihan (otomatis)</label><input value={`Rp ${remaining.toLocaleString('id-ID')}`} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" /></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Tanggal Pembayaran *</label><input type="date" value={paymentForm.date} onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" /></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Jenis Pembayaran *</label><select value={paymentForm.method} onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })} className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"><option>Transfer Bank (BCA)</option><option>Transfer Mandiri</option><option>Tunai</option></select></div>
                        <div><label className="mb-1 block text-xs text-slate-600">Status Pembayaran (otomatis)</label><input value={remaining === 0 ? 'Lunas' : 'DP'} readOnly className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm" /></div>
                      </div>
                      <div className="mt-4"><label className="mb-1 block text-xs text-slate-600">Catatan Pembayaran</label><textarea rows="3" value={paymentForm.note} onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })} placeholder="Tuliskan catatan..." className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" /></div>
                      <div className="mt-5 flex justify-end gap-2">
                        <Link to="/keuangan/pembayaran" onClick={() => setEditingPaymentId(null)} className="rounded-md border border-slate-200 px-4 py-2 text-sm">Batal</Link>
                        <button type="button" onClick={() => {
                          const previousAmount = editingPaymentId
                            ? Number(paymentForm.paidPreviously || 0)
                            : 0;
                          const newAmount = Number(paymentForm.amount || 0);
                          const recordedAmount = editingPaymentId
                            ? previousAmount + newAmount
                            : newAmount;
                          const nextPayment = {
                            id: editingPaymentId || 'BYR-2026-0211',
                            orderId: paymentForm.orderId,
                            invoiceId: paymentForm.invoiceId,
                            date: new Date(`${paymentForm.date}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
                            amount: recordedAmount,
                            totalBill: Number(paymentForm.totalBill || 0),
                            paid: recordedAmount,
                            method: paymentForm.method,
                            status: remaining === 0 ? 'Lunas' : 'DP'
                          };
                          setPayments((current) =>
                            editingPaymentId
                              ? current.map((payment) => (payment.id === editingPaymentId ? nextPayment : payment))
                              : [nextPayment, ...current]
                          );
                          setEditingPaymentId(null);
                          navigate('/keuangan/pembayaran');
                        }} className="rounded-md bg-[#183153] px-4 py-2 text-sm text-white">
                          {editingPaymentId ? 'Simpan Perubahan' : 'Simpan Pembayaran'}
                        </button>
                      </div>
                    </>
                  );
                })()}
              </section>
            </div>
          ) : location.pathname === '/keuangan/supplier' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  <span>Dashboard</span>
                  <span className="material-symbols-outlined align-middle text-base mx-1">chevron_right</span>
                  <span className="text-[#183153] font-medium">Data Supplier</span>
                </div>
                <button
                  type="button"
                  onClick={() => openSupplierModal()}
                  className="rounded-md bg-[#183153] px-4 py-2 text-sm font-medium text-white hover:bg-[#2864A6]"
                >
                  + Tambah Supplier
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={supplierSearch}
                  onChange={(e) => setSupplierSearch(e.target.value)}
                  placeholder="Cari nama atau ID Supplier..."
                  className="w-72 rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:outline-none"
                />
              </div>

              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-white text-xs text-slate-600">
                      <tr>
                        <th className="px-5 py-3 font-semibold">ID Supplier</th>
                        <th className="px-5 py-3 font-semibold">Nama Supplier</th>
                        <th className="px-5 py-3 font-semibold">Nomor Telepon</th>
                        <th className="px-5 py-3 font-semibold">Alamat</th>
                        <th className="px-5 py-3 font-semibold">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSuppliers.map((supplier) => (
                        <tr key={supplier.id} className="text-slate-700">
                          <td className="px-5 py-4 font-medium">{supplier.id}</td>
                          <td className="px-5 py-4 font-medium text-slate-800">{supplier.nama}</td>
                          <td className="px-5 py-4">{supplier.telepon}</td>
                          <td className="px-5 py-4">{supplier.alamat}</td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openSupplierModal(supplier)}
                              className="text-slate-700 hover:text-blue-700"
                            >
                              Ubah
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteSupplier(supplier.id)}
                              className="ml-3 text-rose-600 hover:text-rose-800"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredSuppliers.length === 0 && (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-slate-400">
                            Supplier tidak ditemukan.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {showSupplierModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
                  <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-bold text-slate-800">
                        {editingSupplierId ? 'Ubah Supplier' : 'Tambah Supplier'}
                      </h2>
                      <button type="button" onClick={() => setShowSupplierModal(false)}>
                        <X className="h-5 w-5 text-slate-400" />
                      </button>
                    </div>
                    <form onSubmit={handleSupplierSubmit} className="space-y-4">
                      <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">Nama Supplier</label>
                        <input
                          required
                          value={supplierForm.nama}
                          onChange={(e) => setSupplierForm({ ...supplierForm, nama: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">Nomor Telepon</label>
                        <input
                          required
                          value={supplierForm.telepon}
                          onChange={(e) => setSupplierForm({ ...supplierForm, telepon: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">Alamat</label>
                        <textarea
                          required
                          rows="3"
                          value={supplierForm.alamat}
                          onChange={(e) => setSupplierForm({ ...supplierForm, alamat: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowSupplierModal(false)}
                          className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                        >
                          Batal
                        </button>
                        <button type="submit" className="rounded-lg bg-[#183153] px-4 py-2 text-sm text-white">
                          Simpan
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
              <span className="material-symbols-outlined text-5xl text-slate-300">
                {activeMenu.icon}
              </span>
              <h2 className="mt-3 text-xl font-bold text-slate-800">{activeMenu.label}</h2>
              <p className="mt-2 text-sm text-slate-500">
                Halaman {activeMenu.label} belum tersedia di project ini.
              </p>
              <Link
                to="/dashboard-keuangan"
                className="inline-block mt-5 rounded-lg bg-[#2864A6] px-4 py-2 text-sm font-medium text-white"
              >
                Kembali ke Dashboard
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

