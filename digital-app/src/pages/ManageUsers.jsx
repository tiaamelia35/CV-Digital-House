import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ManageUsers() {
  const [users, setUsers] = useState(() => {
  const oldUsers = [
    { id: "USR-001", name: "Rina Wijaya", username: "rina.owner", role: "Owner", status: "Aktif" },
    { id: "USR-002", name: "Andi Pratama", username: "andi.marketing", role: "Marketing", status: "Aktif" },
    { id: "USR-003", name: "Dewi Lestari", username: "dewi.produksi", role: "Desain dan Produksi", status: "Aktif" },
    { id: "USR-004", name: "Budi Hartono", username: "budi.keuangan", role: "Keuangan", status: "Nonaktif" },
  ];

  const savedUsers = JSON.parse(
    localStorage.getItem("digitalHouseUsers") || "[]"
  );

  return [
    ...oldUsers,
    ...savedUsers.filter(
      (saved) => !oldUsers.some((old) => old.id === saved.id)
    ),
  ];
});

useEffect(() => {
  localStorage.setItem("digitalHouseUsers", JSON.stringify(users));
}, [users]);

useEffect(() => {
  localStorage.setItem("digitalHouseUsers", JSON.stringify(users));
}, [users]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "Marketing",
    status: "Aktif",
  });
  const [error, setError] = useState("");

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      name: "",
      username: "",
      password: "",
      confirmPassword: "",
      role: "Marketing",
      status: "Aktif",
    });
    setError("");
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingId(user.id);
    setForm({
      name: user.name,
      username: user.username,
      password: "",
      confirmPassword: "",
      role: user.role,
      status: user.status,
    });
    setError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.username.trim()) {
      setError("Nama pengguna dan username wajib diisi.");
      return;
    }

    if (!editingId && !form.password) {
      setError("Kata sandi wajib diisi.");
      return;
    }

    if (form.password && form.password !== form.confirmPassword) {
      setError("Konfirmasi kata sandi tidak sesuai.");
      return;
    }

    if (editingId) {
      setUsers(users.map((user) =>
        user.id === editingId
          ? {
              ...user,
              name: form.name,
              username: form.username,
              role: form.role,
              status: form.status,
            }
          : user
      ));
    } else {
      const newUser = {
        id: `USR-${String(users.length + 1).padStart(3, "0")}`,
        name: form.name,
        username: form.username,
        role: form.role,
        status: form.status,
      };
      setUsers([...users, newUser]);
    }

    setShowModal(false);
  };

  const toggleStatus = (id) => {
    setUsers(users.map((user) =>
      user.id === id
        ? { ...user, status: user.status === "Aktif" ? "Nonaktif" : "Aktif" }
        : user
    ));
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-[#0B1C30]">

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#183153] text-white shrink-0">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-9 h-9 rounded bg-[#16A6A1] flex items-center justify-center font-bold">
            DH
          </div>
          <div>
            <p className="font-semibold text-sm">CV Digital House</p>
            <p className="text-xs text-blue-100">Panel Owner</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link to="/dashboard-owner" className="flex items-center gap-3 px-3 py-3 rounded text-blue-100 hover:bg-white/10 text-sm">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link to="/pengguna" className="flex items-center gap-3 px-3 py-3 rounded bg-[#2864A6] text-white text-sm font-medium">
            <span className="material-symbols-outlined">manage_accounts</span>
            Mengelola Pengguna
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-blue-100 hover:bg-white/10 rounded text-sm">
            <span className="material-symbols-outlined">logout</span>
            Keluar
          </Link>
        </div>
      </aside>

      {/* Konten utama */}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-[#D3DCE8] px-4 lg:px-8 flex items-center justify-between">
          <h1 className="font-semibold text-lg text-[#183153]">
            Mengelola Pengguna
          </h1>

          <div className="flex items-center gap-2.5 border-l border-[#D3DCE8] pl-4">
            <div className="w-9 h-9 rounded-full bg-[#183153] text-white flex items-center justify-center text-sm">
              RW
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">Rina Wijaya</p>
              <p className="text-xs text-gray-500">Owner</p>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-4 lg:p-8 space-y-6">

          {/* Breadcrumb dan tombol tambah */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav className="flex items-center gap-2 text-sm text-gray-500">
              <a href="/" className="hover:text-[#183153]">Dashboard</a>
              <span className="material-symbols-outlined text-base">chevron_right</span>
              <span className="text-[#183153] font-medium">Mengelola Pengguna</span>
            </nav>

            <a
            href="/pengguna/tambah"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#183153] text-white hover:bg-[#2864A6] text-sm font-medium">
                <span className="material-symbols-outlined text-lg">person_add</span>
                Tambah Pengguna
            </a>
          </div>

          {/* Tabel pengguna */}
          <section className="bg-white rounded-lg border border-[#D3DCE8] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#EFF2F7] border-b border-[#D3DCE8]">
                  <tr className="text-xs text-gray-600">
                    <th className="px-4 py-4">ID Pengguna</th>
                    <th className="px-4 py-4">Nama Pengguna</th>
                    <th className="px-4 py-4">Username</th>
                    <th className="px-4 py-4">Jabatan / Role</th>
                    <th className="px-4 py-4">Status Akun</th>
                    <th className="px-4 py-4 text-right">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#D3DCE8]">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 text-sm">
                      <td className="px-4 py-4 font-mono text-[#183153] whitespace-nowrap">
                        {user.id}
                      </td>
                      <td className="px-4 py-4 font-medium whitespace-nowrap">
                        {user.name}
                      </td>
                      <td className="px-4 py-4 text-gray-600 whitespace-nowrap">
                        {user.username}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs ${
                          user.status === "Aktif"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => openEditModal(user)}
                          className="text-[#183153] hover:underline font-medium"
                        >
                          Ubah Hak Akses
                        </button>
                        {user.status === "Nonaktif" && (
                          <button
                            onClick={() => toggleStatus(user.id)}
                            className="ml-3 text-green-700 hover:underline"
                          >
                            Aktifkan
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* Modal tambah dan ubah pengguna */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#183153]/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="font-semibold text-lg text-[#183153]">
                Form Akun Pengguna
              </h2>
              <button onClick={() => setShowModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-sm font-medium">Nama Pengguna *</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-sm font-medium">Username *</span>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Kata Sandi *</span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required={!editingId}
                  placeholder={editingId ? "Kosongkan jika tidak diubah" : ""}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Konfirmasi Kata Sandi *</span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required={!!form.password}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Jabatan / Role *</span>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  <option>Owner</option>
                  <option>Marketing</option>
                  <option>Desain dan Produksi</option>
                  <option>Keuangan</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">Status Akun *</span>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  <option>Aktif</option>
                  <option>Nonaktif</option>
                </select>
              </label>

              {error && (
                <p className="sm:col-span-2 text-sm text-red-600">{error}</p>
              )}

              <div className="sm:col-span-2 flex justify-end gap-2 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded border text-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-[#183153] text-white text-sm hover:bg-[#2864A6]"
                >
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageUsers;
