import { useMemo, useState } from "react";
import {
    TrendingUp,
    PieChart,
    Coins,
    PlusCircle,
    Download,
    Search,
    X
} from "lucide-react";

export default function Keuangan() {
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");
    const [transactions, setTransactions] = useState([
        { id: "TRX-202612-001", date: "15 Des 2026, 14:20", type: "Pemasukan", category: "Penjualan", desc: "Penjualan Cetakan Spanduk #42", amount: 3450000, status: "Lunas" },
        { id: "EXP-202612-014", date: "14 Des 2026, 09:15", type: "Pengeluaran", category: "Operasional Kas", desc: "Pembayaran Listrik & Kebersihan", amount: 850000, status: "Lunas" }
    ]);
    const [formData, setFormData] = useState({
        type: "Pemasukan",
        category: "",
        amount: "",
        desc: "",
    });

    const filteredTransactions = useMemo(() => {
        const keyword = search.trim().toLowerCase();
        if (!keyword) return transactions;

        return transactions.filter((tx) =>
            [tx.id, tx.type, tx.category, tx.desc, tx.status].some((value) =>
                String(value).toLowerCase().includes(keyword)
            )
        );
    }, [search, transactions]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const amount = Number(formData.amount);
        if (!Number.isFinite(amount) || amount <= 0) return;

        const prefix = formData.type === "Pemasukan" ? "TRX" : "EXP";
        const newTx = {
            id: `${prefix}-${Date.now().toString().slice(-8)}`,
            date: "Baru saja",
            type: formData.type,
            category: formData.category.trim(),
            desc: formData.desc.trim(),
            amount,
            status: "Lunas"
        };

        setTransactions((current) => [newTx, ...current]);
        setShowModal(false);
        setFormData({ type: "Pemasukan", category: "", amount: "", desc: "" });
    };

    return (
        <div className="p-6 space-y-6 bg-slate-50 min-h-screen text-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Manajemen Keuangan</h1>
                    <p className="text-sm text-slate-500">Kelola alur kas, pengeluaran operasional, dan laporan laba rugi CV Digital House</p>
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setShowModal(true)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition"
                    >
                        <PlusCircle className="w-4 h-4" /> Catat Transaksi
                    </button>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 border border-slate-200 transition"
                    >
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider">Total Pendapatan</span>
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUp className="w-4 h-4" /></div>
                    </div>
                    <div className="text-2xl font-bold text-slate-900">Rp 45.850.000</div>
                    <p className="text-xs text-emerald-600 font-medium mt-2">↑ 12.5% <span className="text-slate-400">vs bulan lalu</span></p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider">Laba Bersih</span>
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><PieChart className="w-4 h-4" /></div>
                    </div>
                    <div className="text-2xl font-bold text-slate-900">Rp 27.530.000</div>
                    <p className="text-xs text-emerald-600 font-medium mt-2">Margin Laba 60%</p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider">Saldo Kas</span>
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Coins className="w-4 h-4" /></div>
                    </div>
                    <div className="text-2xl font-bold text-slate-900">Rp 62.100.000</div>
                    <p className="text-xs text-emerald-600 font-medium mt-2">Terverifikasi Sistem</p>
                </div>
            </div>

            {/* Tabel Mutasi Transaksi */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h3 className="font-bold text-slate-900">Jurnal &amp; Mutasi Kas</h3>
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Cari transaksi..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full sm:w-64"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs font-semibold uppercase">
                                <th className="py-3 px-5">ID / Waktu</th>
                                <th className="py-3 px-5">Jenis</th>
                                <th className="py-3 px-5">Kategori</th>
                                <th className="py-3 px-5">Keterangan</th>
                                <th className="py-3 px-5">Nominal</th>
                                <th className="py-3 px-5">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-slate-50 transition">
                                    <td className="py-3.5 px-5">
                                        <p className="font-semibold text-slate-900">{tx.id}</p>
                                        <p className="text-xs text-slate-400">{tx.date}</p>
                                    </td>
                                    <td className="py-3.5 px-5">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${tx.type === "Pemasukan" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                                            {tx.type}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-5 font-medium text-slate-700">{tx.category}</td>
                                    <td className="py-3.5 px-5 text-slate-500">{tx.desc}</td>
                                    <td className={`py-3.5 px-5 font-semibold ${tx.type === "Pemasukan" ? "text-emerald-600" : "text-rose-600"}`}>
                                        {tx.type === "Pemasukan" ? "+" : "-"} Rp {tx.amount.toLocaleString("id-ID")}
                                    </td>
                                    <td className="py-3.5 px-5"><span className="px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded border">{tx.status}</span></td>
                                </tr>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="py-8 px-5 text-center text-slate-400">Tidak ada transaksi ditemukan.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal form input */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-lg rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="font-bold text-slate-900">Input Transaksi Keuangan</h3>
                            <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Jenis Transaksi</label>
                                <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm">
                                    <option value="Pemasukan">Pemasukan (Income)</option>
                                    <option value="Pengeluaran">Pengeluaran (Expense)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Kategori</label>
                                <input type="text" required placeholder="Contoh: Operasional, Pembelian Bahan" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Nominal (Rp)</label>
                                <input type="number" min="1" required placeholder="500000" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Keterangan</label>
                                <textarea rows="2" placeholder="Detail transaksi..." value={formData.desc} onChange={(e) => setFormData({ ...formData, desc: e.target.value })} className="w-full border border-slate-200 rounded-xl p-2.5 text-sm"></textarea>
                            </div>
                            <div className="pt-2 flex justify-end gap-3">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-600">Batal</button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700">Simpan Transaksi</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
