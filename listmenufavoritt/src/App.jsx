import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="title">
      <h1>Resto Favorit Kita</h1>
      <p>Daftar Menu Makanan & Minuman Terlaris</p>
    </div>
  );
}

function MenuCard({ namaMenu, harga, kategori }) {
  return (
    <div className="card">
      <span className="category-tag">{kategori}</span>
      <h2>{namaMenu}</h2>
      <p className="price">Rp {Number(harga).toLocaleString("id-ID")}</p>
      <div className="card-actions">
        <button className="btn-small">Detail</button>
      </div>
    </div>
  );
}

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [menu, setMenu] = useState([
    { namaMenu: "Nasi Goreng Spesial", harga: "25000", kategori: "Makanan" },
    { namaMenu: "Es Teh Manis", harga: "5000", kategori: "Minuman" },
    { namaMenu: "Kentang Goreng", harga: "15000", kategori: "Snack" },
  ]);

  const [input, setInput] = useState({
    namaMenu: "",
    harga: "",
    kategori: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.namaMenu || !input.harga) return alert("Isi semua data!");
    setMenu([...menu, input]);
    setShowForm(false);
    setInput({ namaMenu: "", harga: "", kategori: "" }); // Reset input
  };

  return (
    <div className="app-container">
      <Header />

      <div className="action-bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          + Tambah Menu Baru
        </button>
      </div>

      <div className="card-container">
        {menu.map((item, idx) => (
          <MenuCard key={idx} {...item} />
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Input Menu Baru</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="namaMenu"
                placeholder="Nama Menu"
                value={input.namaMenu}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="harga"
                placeholder="Harga (Rp)"
                value={input.harga}
                onChange={handleChange}
                required
              />
              <select name="kategori" value={input.kategori} onChange={handleChange} required>
                <option value="">-- Pilih Kategori --</option>
                <option value="Makanan">Makanan</option>
                <option value="Minuman">Minuman</option>
                <option value="Snack">Snack</option>
              </select>
              <div className="modal-actions">
                <button type="button" className="btn btn-cancel" onClick={() => setShowForm(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-save">
                  Simpan Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}