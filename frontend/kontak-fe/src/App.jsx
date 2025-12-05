import { useState, useEffect } from "react";

export default function App() {
  const API = "http://127.0.0.1:3000/kontak";

  const emptyForm = { id: null, name: "", email: "", pesan: "" };

  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [selected, setSelected] = useState(null);

  // LOAD DATA
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(err => console.log(err));
  }, []);

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) return;

    if (form.id) {
      const res = await fetch(`${API}/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      setContacts(contacts.map(c => c.id === form.id ? result.data : c));
    } else {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      setContacts([...contacts, result]);
    }

    setForm(emptyForm);
    setSelected(null);
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin hapus kontak?")) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });

    setContacts(contacts.filter(c => c.id !== id));
    setForm(emptyForm);
  };

  const handleSelect = (c) => {
    setSelected(c.id);
    setForm(c);
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">

      {/* SIDEBAR */}
      <div className="w-72 bg-white shadow-lg p-6 border-r border-gray-200 flex flex-col gap-5">

        <button
          className="bg-gray-900 text-white py-3 rounded-full text-lg hover:bg-gray-700 transition"
          onClick={() => {
            setSelected(null);
            setForm(emptyForm);
          }}
        >
          + Tambah Kontak
        </button>

        <div className="flex flex-col gap-2">
          {contacts.map((c) => (
            <div
              key={c.id}
              onClick={() => handleSelect(c)}
              className={`p-3 rounded-xl cursor-pointer border transition ${
                selected === c.id
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-gray-100 hover:bg-gray-200 border-gray-300"
              }`}
            >
              {c.name}
            </div>
          ))}
        </div>
      </div>

      {/* FORM */}
      <div className="flex-1 p-10">
        <h2 className="text-3xl font-semibold mb-8 tracking-tight">
          Form Kontak
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-xl">

          <input
            type="text"
            placeholder="Nama"
            className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 bg-white"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 bg-white"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            placeholder="Pesan"
            className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 bg-white h-32"
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
          />

          <div className="flex gap-3">
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full text-lg hover:bg-gray-700 transition">
              {form.id ? "Update" : "Add"}
            </button>

            {form.id && (
              <button
                type="button"
                onClick={() => handleDelete(form.id)}
                className="bg-gray-300 text-gray-900 px-6 py-2 rounded-full text-lg hover:bg-gray-400 transition"
              >
                Delete
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
